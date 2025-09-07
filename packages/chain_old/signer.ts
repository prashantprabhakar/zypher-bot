// packages/chain/signer.ts
export interface Signer {
  address(): Promise<string>;
  sendTransaction(tx: ethers.TransactionRequest): Promise<string /* txHash */>;
}
