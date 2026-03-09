import useWalletStore from '@/store/walletStore';
import { Button } from '@heroui/react';
import { Upload } from 'lucide-react';
import { useRef } from 'react';

const LoadWallet = () => {
  const ref = useRef<HTMLInputElement | null>(null);

  const loadWallet = useWalletStore((s) => s.loadWallet);

  const openWalletFile = () => {
    ref.current?.click();
  };

  const onLoadWallet = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      loadWallet(file);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Button className="ml-3" onClick={openWalletFile}>
        <Upload size={18} /> Load Wallet
      </Button>
      <input
        type="file"
        ref={ref}
        accept=".json"
        onChange={onLoadWallet}
        className="hidden"
      />
    </>
  );
};

export default LoadWallet;
