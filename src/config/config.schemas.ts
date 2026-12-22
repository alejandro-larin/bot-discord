import z from 'zod';

export const EnvSchema = z.object({
  DISCORD_BOT_TOKEN: z.string(),
  CLIENT_ID: z.string(),
  GUILD_ID: z.string(),
  CHANNEL_ID: z.string(),
});
