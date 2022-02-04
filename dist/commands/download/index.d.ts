import { Command } from '@oclif/core';
export default class Download extends Command {
    static description: string;
    static examples: string[];
    static args: {
        name: string;
    }[];
    static flags: {
        name: import("@oclif/core/lib/interfaces").OptionFlag<string | undefined>;
        type: import("@oclif/core/lib/interfaces").OptionFlag<string>;
    };
    run(): Promise<void>;
}
