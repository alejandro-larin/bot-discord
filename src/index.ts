import { commands } from "./commands";
import { env } from "./config/config";
import { BotConfigurator } from "./configurator";

const token = env.DISCORD_BOT_TOKEN;
const bot = BotConfigurator.create(commands);

bot.login(token);
