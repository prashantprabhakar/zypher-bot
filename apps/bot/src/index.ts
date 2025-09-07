import { Bot } from "grammy";
import { config } from "@zypher/utils/src/config";
import { registerCommands } from "./config/commands";
import { logInfo } from "@zypher/logger";

async function run() {
  const bot = new Bot(config.telegramToken);

  registerCommands(bot);

  logInfo("🤖 Bot started...");
  await bot.start();
}

run().catch((err) => {
  console.error("Bot error:", err);
});
