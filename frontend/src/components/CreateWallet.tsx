import useWalletStore from '@/store/walletStore';
import {
  Button,
  Description,
  ErrorMessage,
  Form,
  Input,
  Label,
  Modal,
  TextField,
} from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { BadgePlus } from 'lucide-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import z from 'zod';

const createWalletSchema = z.object({
  walletName: z.string().min(3, 'Wallet name must be atleast 3 characters'),
});

type CreateWalletForm = z.infer<typeof createWalletSchema>;

const CreateWallet = () => {
  const [open, setOpen] = useState<boolean>(false);
  const createWallet = useWalletStore((s) => s.createWallet);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateWalletForm>({
    resolver: zodResolver(createWalletSchema),
    defaultValues: {
      walletName: '',
    },
  });

  const onSubmit = ({ walletName }: CreateWalletForm) => {
    createWallet(walletName);
    reset();
    setOpen(false);
  };

  return (
    <Modal isOpen={open} onOpenChange={(isOpen) => setOpen(isOpen)}>
      <Button>
        <BadgePlus size={18} /> Create Wallet
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-100">
            <Form onSubmit={handleSubmit(onSubmit)}>
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading className="text-lg">Create Wallet</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <Controller
                  control={control}
                  name="walletName"
                  render={({ field }) => (
                    <TextField>
                      <Label>Wallet Name</Label>
                      <Input
                        value={field.value}
                        onChange={field.onChange}
                        type="text"
                        variant="secondary"
                      />
                      <Description>
                        An identifiable name for your wallet.
                      </Description>
                    </TextField>
                  )}
                />
                {errors.walletName && (
                  <ErrorMessage>{errors.walletName.message}</ErrorMessage>
                )}
              </Modal.Body>
              <Modal.Footer>
                <Button type="submit">Create</Button>
              </Modal.Footer>
            </Form>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default CreateWallet;
