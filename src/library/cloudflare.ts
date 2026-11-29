import type {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from 'axios'

type RetryConfig = InternalAxiosRequestConfig & {_99dlCloudflareRetried?: boolean}

function isCloudflareChallenge(error: AxiosError): boolean {
  const status = error.response?.status
  if (status !== 403 && status !== 503) return false

  const mitigated = String(
    error.response?.headers?.['cf-mitigated'] ?? '',
  ).toLowerCase()
  if (mitigated.includes('challenge')) return true

  const body = typeof error.response?.data === 'string' ? error.response.data : ''
  return /just a moment|security verification|cf_chl|challenge-platform/i.test(body)
}

function friendlyError(error: AxiosError): Error {
  const status = error.response?.status
  const url = error.config?.url ?? 'request'
  if (status) return new Error(`Request failed with status code ${status} (${url})`)
  if (error.code === 'ECONNABORTED') return new Error(`Request timed out (${url})`)
  return new Error(`${error.message} (${url})`)
}

async function solve(url: string): Promise<{cookie: string; ua: string}> {
  const {chromium} = await import('playwright-core')
  let browser
  for (const channel of ['chrome', 'msedge'] as const) {
    try {
      browser = await chromium.launch({
        args: ['--disable-blink-features=AutomationControlled'],
        channel,
        headless: false,
        ignoreDefaultArgs: ['--enable-automation'],
      })
      break
    } catch {
      // Try the next locally installed browser.
    }
  }

  if (!browser) {
    throw new Error(
      '99csw.com requires a Cloudflare security check. Install Chrome or Edge, or set "cookie" and "ua" manually in the 99dl config file.',
    )
  }

  try {
    const context = await browser.newContext()
    await context.addInitScript(
      'Object.defineProperty(navigator, "webdriver", {get: () => undefined})',
    )
    const page = await context.newPage()
    const ua = await page.evaluate<string>('navigator.userAgent')
    await page.goto(url, {waitUntil: 'domcontentloaded'})

    const hostname = new URL(url).hostname.replace(/^\./, '')
    const deadline = Date.now() + 90_000
    let cookies = await context.cookies()
    while (
      Date.now() < deadline
      && cookies.every(
        c => !(
          c.name === 'cf_clearance'
          && (hostname === c.domain.replace(/^\./, '')
            || hostname.endsWith(`.${c.domain.replace(/^\./, '')}`))
        ),
      )
    ) {
      await new Promise<void>(resolve => {
        setTimeout(resolve, 500)
      })
      cookies = await context.cookies()
    }

    await page.waitForLoadState('domcontentloaded')
    await page.waitForTimeout(1000)
    cookies = await context.cookies()

    const clearance = cookies.filter(
      c => c.name === 'cf_clearance'
        || hostname === c.domain.replace(/^\./, '')
        || hostname.endsWith(`.${c.domain.replace(/^\./, '')}`),
    )
    const cookie = clearance.map(c => `${c.name}=${c.value}`).join('; ')

    if (!cookie.includes('cf_clearance=')) {
      throw new Error(
        'Could not complete the Cloudflare security check. Set "cookie" and "ua" manually in the 99dl config file.',
      )
    }

    return {cookie, ua}
  } finally {
    await browser.close()
  }
}

export function attachCloudflareHandler(ajax: AxiosInstance): void {
  ajax.interceptors.response.use(undefined, async (error: AxiosError) => {
    const cfg = error.config as RetryConfig | undefined
    if (!cfg || !isCloudflareChallenge(error) || cfg._99dlCloudflareRetried) {
      throw friendlyError(error)
    }

    cfg._99dlCloudflareRetried = true
    const url = new URL(cfg.url ?? '', cfg.baseURL ?? globalThis.config?.baseUrl).href
    const {cookie, ua} = await solve(url)

    ajax.defaults.headers.common.Cookie = cookie
    ajax.defaults.headers.common['User-Agent'] = ua
    cfg.headers.Cookie = cookie
    cfg.headers['User-Agent'] = ua
    globalThis.config.cookie = cookie
    globalThis.config.ua = ua

    return ajax.request(cfg)
  })
}
