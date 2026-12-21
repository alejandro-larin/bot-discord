import { config, type DotenvPopulateInput } from "dotenv";
import { EnvSchema } from "./config.schemas";

const processEnv: DotenvPopulateInput = {};
const path = [".env"];

config({ processEnv, path });

export const env = EnvSchema.parse(processEnv);
