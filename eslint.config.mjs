import oclif from 'eslint-config-oclif'

// The project predates oclif's current lint rules; keep the modern config for
// formatting/imports but relax the strict type-aware rules that would require
// a broader refactor of the download logic.
const relaxedRules = {
  '@stylistic/max-statements-per-line': 'off',
  '@typescript-eslint/no-explicit-any': 'off',
  '@typescript-eslint/no-floating-promises': 'off',
  '@typescript-eslint/no-require-imports': 'off',
  '@typescript-eslint/no-shadow': 'off',
  '@typescript-eslint/no-unnecessary-type-conversion': 'off',
  '@typescript-eslint/no-unsafe-argument': 'off',
  '@typescript-eslint/no-unsafe-assignment': 'off',
  '@typescript-eslint/no-unsafe-call': 'off',
  '@typescript-eslint/no-unsafe-member-access': 'off',
  '@typescript-eslint/no-unused-expressions': 'off',
  '@typescript-eslint/no-unused-vars': 'off',
  '@typescript-eslint/prefer-for-of': 'off',
  '@typescript-eslint/prefer-nullish-coalescing': 'off',
  '@typescript-eslint/restrict-plus-operands': 'off',
  '@typescript-eslint/restrict-template-expressions': 'off',
  'block-scoped-var': 'off',
  eqeqeq: 'off',
  'import-x/no-anonymous-default-export': 'off',
  'import-x/no-named-as-default': 'off',
  'import-x/no-named-as-default-member': 'off',
  'no-await-in-loop': 'off',
  'no-multi-assign': 'off',
  'no-var': 'off',
  'prefer-const': 'off',
  'prefer-regex-literals': 'off',
  radix: 'off',
  'require-unicode-regexp': 'off',
  'unicorn/consistent-boolean-name': 'off',
  'unicorn/logical-assignment-operators': 'off',
  'unicorn/no-for-loop': 'off',
  'unicorn/no-global-object-property-assignment': 'off',
  'unicorn/no-return-array-push': 'off',
  'unicorn/prefer-at': 'off',
  'unicorn/prefer-code-point': 'off',
  'unicorn/prefer-module': 'off',
  'unicorn/prefer-string-slice': 'off',
}

const config = [
  {ignores: ['dist/**', 'node_modules/**', 'coverage/**', 'oclif.manifest.json']},
  ...oclif,
  {
    files: ['test/**/*.ts'],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.eslint.json',
        projectService: false,
        tsconfigRootDir: process.cwd(),
      },
    },
  },
  {rules: relaxedRules},
]

export default config
