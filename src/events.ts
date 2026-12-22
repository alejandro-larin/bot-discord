import { Events } from 'discord.js';
import type { Bot } from './bot';
import { env } from './config/config';

export function attachEvents(bot: Bot) {
  bot.once(Events.ClientReady, (client) => {
    console.log(`Listo como ${client.user.tag}`);
  });

  bot.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    const isAllowedChannel = env.CHANNEL_ID === interaction.channelId;
    if (!isAllowedChannel) {
      await interaction.reply({
        content: `Usa los comandos en <#${env.CHANNEL_ID}>.`,
        flags: 'Ephemeral',
      });
      return;
    }

    const command = bot.commands.get(interaction.commandName);
    if (!command) return;

    await command.run(interaction);
  });
}
