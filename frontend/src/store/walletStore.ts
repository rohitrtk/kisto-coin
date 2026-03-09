import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ec as EC } from 'elliptic';
import type { Transaction, Wallet } from '@/types';

const ec = new EC('secp256k1');

const createKeyPair = () => {
  const key = ec.genKeyPair();

  return {
    publicKey: key.getPublic('hex'),
    privateKey: key.getPrivate('hex'),
    createdAt: Date.now(),
  };
};

const signTransaction = (tx: Transaction, privateKey: string) => {
  const message = JSON.stringify(tx, Object.keys(tx).sort());
  const hash = ec.hash().update(message).digest('hex');
  const key = ec.keyFromPrivate(privateKey, 'hex');
  const signature = key.sign(hash).toDER('hex');
  return { signature, hash };
};

const verifyTransaction = (
  txHash: string,
  signature: string,
  publicKey: string,
) => {
  const publicKeyHex = ec.keyFromPublic(publicKey, 'hex');
  const isValid = publicKeyHex.verify(txHash, signature);
  return isValid;
};

type Store = {
  wallets: Record<string, Wallet>;
  balances: Record<string, number>;

  createWallet: (name: string) => Wallet;
  loadWallet: (file: File) => Promise<Wallet>;
  addWallet: (wallet: Wallet) => void;
  removeWallet: (publicKey: string) => void;

  setBalances: (balances: Record<string, number>) => void;

  signTransaction: (
    tx: Transaction,
    privateKey: string,
  ) => {
    signature: string;
    hash: string;
  };
  verifyTransaction: (
    txHash: string,
    signature: string,
    publicKey: string,
  ) => boolean;
};

const useWalletStore = create<Store>()(
  persist(
    (set, get) => ({
      wallets: {},
      balances: {},

      addWallet: (wallet) =>
        set((state) => ({
          wallets: {
            ...state.wallets,
            [wallet.publicKey]: wallet,
          },
        })),

      createWallet: (name) => {
        const { publicKey, privateKey, createdAt } = createKeyPair();

        const wallet: Wallet = {
          name,
          publicKey,
          privateKey,
          createdAt,
        };

        get().addWallet(wallet);

        return wallet;
      },

      loadWallet: async (file) => {
        const text = await file.text();
        const wallet = JSON.parse(text);

        const walletHasAllKeys = [
          'name',
          'publicKey',
          'privateKey',
          'createdAt',
        ].every((key) => key in wallet);

        if (!walletHasAllKeys) {
          throw new Error('Wallet is missing required keys.');
        }

        get().addWallet(wallet);

        return wallet;
      },

      removeWallet: (publicKey) =>
        set((state) => {
          const updated = { ...state.wallets };
          delete updated[publicKey];

          return { wallets: updated };
        }),

      setBalances: (balances) => set({ balances }),

      signTransaction,
      verifyTransaction,
    }),
    {
      name: 'wallet-storage',
      partialize: (state) => ({
        wallets: state.wallets,
      }),
    },
  ),
);

export default useWalletStore;
