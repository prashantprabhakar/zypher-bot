// packages/domain/types.ts
export type ChainId = 'ethereum' | 'bsc' | 'base' | 'arbitrum' | 'polygon';

export interface CreateWalletCmd {
  userId: string;
  chainId: ChainId;
  derivationPath?: string;
  label?: string;
}

export interface TradeOrder {
  id: string;
  userId: string;
  walletId: string;
  chainId: ChainId;
  side: 'BUY' | 'SELL';
  router: 'uniswapv2' | 'uniswapv3' | 'pancake';
  tokenIn: string;   // address or 'ETH'
  tokenOut: string;  // address
  amountInWei?: string;
  amountOutMinWei?: string;
  slippageBps: number;
  deadlineSec: number;
  strategy?: 'MARKET' | 'LIMIT' | 'SNIPER';
}
