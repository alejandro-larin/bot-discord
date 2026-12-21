import z from "zod";

export const EnvSchema = z.object({
  DISCORD_BOT_TOKEN: z.string(),
});
