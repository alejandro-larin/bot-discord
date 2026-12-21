import type { Command } from "./bot";

export const commands: Command[] = [
  {
    name: "ping",
    description: "Responde con Pong!",
    run: async (interaction) => {
      await interaction.reply("¡Pong!");
    },
  },
];

