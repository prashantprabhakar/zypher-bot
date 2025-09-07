import * as dotenv from "dotenv";

dotenv.config();

export const config = {
  telegramToken: process.env.TELEGRAM_TOKEN!,
  rpcUrl: process.env.RPC_URL!,
};
