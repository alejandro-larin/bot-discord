import "dotenv/config";
import { REST, Routes, SlashCommandBuilder } from "discord.js";
import { commands } from "./commands";
import { env } from "./config/config";

const body = commands.map((cmd) =>
  new SlashCommandBuilder()
    .setName(cmd.name)
    .setDescription(cmd.description)
    .toJSON()
);

const rest = new REST({ version: "10" }).setToken(env.DISCORD_BOT_TOKEN);


console.log('Started refreshing application (/) commands.');
await rest.put(
  Routes.applicationGuildCommands(env.CLIENT_ID, env.GUILD_ID),
  { body }
);

console.log("Comandos registrados en Discord.");

