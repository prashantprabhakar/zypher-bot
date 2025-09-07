import { Context } from "grammy";
import { createWallet } from "@zypher/blockchain/src/wallet";
import { logInfo } from "@zypher/logger";

export async function createWalletCommand(ctx: Context) {
  const wallet = createWallet();
  logInfo(`Wallet created for user ${ctx.from?.id}: ${wallet.address}`);

  await ctx.reply(
    `🆕 New Ethereum Wallet Created:\n\n` +
    `📍 Address: ${wallet.address}\n\n` +
    `⚠️ Save your private key securely!`
  );
}
