import { Events } from "discord.js";
import type { Bot } from "./bot";

export function attachEvents(bot: Bot) {
  bot.once(Events.ClientReady, (client) => {
    console.log(`Listo como ${client.user.tag}`);
  });

  bot.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    const command = bot.commands.get(interaction.commandName);
    if (!command) return;

    await command.run(interaction);
  });
}
