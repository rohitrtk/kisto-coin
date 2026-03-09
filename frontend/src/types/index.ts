export type APIResponse<T = unknown> = {
  data: T;
  success: boolean;
  message: string | null;
};

export type Paginated<T = unknown> = {
  data: T;
  total: number;
};

export type Wallet = {
  name: string;
  publicKey: string;
  privateKey: string;
  createdAt: number;
};

export type Transaction = {
  amount: number;
  from: string;
  to: string;
  timestamp: number;
};

export type SignedTransaction = Transaction & {
  signature: string;
};

type BlockBase = {
  height: number;
  hash: string;
  previousHash: string;
  timestamp: number;
  miner: string;
  nonce: number;
};

export type L1Block = BlockBase & {
  txCount: number;
};

export type L2Block = BlockBase & {
  transactions: Transaction[];
};
