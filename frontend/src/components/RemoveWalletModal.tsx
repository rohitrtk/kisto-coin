import useWalletStore from '@/store/walletStore';
import { Button, Form, Modal } from '@heroui/react';

type Props = {
  walletToRemove: string | null;
  closeModal: () => void;
};

const RemoveWalletModal = ({ walletToRemove, closeModal }: Props) => {
  const removeWallet = useWalletStore((s) => s.removeWallet);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (walletToRemove) {
      removeWallet(walletToRemove);
    }

    closeModal();
  };

  return (
    <Modal
      isOpen={walletToRemove !== null}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          closeModal();
        }
      }}
    >
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog>
            <Form onSubmit={handleSubmit}>
              <Modal.CloseTrigger />
              <Modal.Header>Delete Wallet</Modal.Header>
              <Modal.Body>
                <div className="block">
                  <p>
                    This will permanently remove the wallet and its private key
                    from your device. If you do not have a backup, you will lose
                    access to this wallet and all of its funds <b>forever</b>.
                  </p>
                  <p className="mt-5">
                    <b>This action cannot be undone.</b>
                  </p>
                </div>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="danger" type="submit">
                  Proceed
                </Button>
              </Modal.Footer>
            </Form>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default RemoveWalletModal;
