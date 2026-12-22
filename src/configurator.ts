import { GatewayIntentBits } from 'discord.js';
import { Bot, type Command } from './bot';
import { attachEvents } from './events';

export class BotConfigurator {
  static create(commandList: Command[]): Bot {
    const bot = new Bot({
      intents: [GatewayIntentBits.Guilds],
    });

    for (const command of commandList) {
      bot.commands.set(command.name, command);
    }

    attachEvents(bot);

    return bot;
  }
}
