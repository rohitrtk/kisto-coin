import { toast } from '@heroui/react';

const useCopyText = () => {
  const copyText = async (text: string) => {
    await navigator.clipboard.writeText(text);
    toast.info('Text copied!', {
      timeout: 2000,
    });
  };

  return { copyText };
};

export default useCopyText;
