import { Client, Collection, type ClientOptions } from "discord.js";

export interface Command {
  name: string;
  description: string;
  run: (interaction: any) => Promise<void>;
}

export class Bot extends Client {
  public commands = new Collection<string, Command>();

  constructor(options: ClientOptions) {
    super(options);
  }
}
