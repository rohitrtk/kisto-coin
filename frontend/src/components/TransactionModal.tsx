import useWalletStore from '@/store/walletStore';
import type { SignedTransaction, Transaction } from '@/types';
import { kToT, tToK } from '@/util';
import {
  Button,
  Form,
  Label,
  Modal,
  ComboBox,
  Input,
  ListBox,
  NumberField,
  Table,
  Checkbox,
  ErrorMessage,
} from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DollarSign } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

const smallestSendableValue = tToK(1);

const transactionSchema = z
  .object({
    from: z.string().min(1, 'Select a wallet'),
    to: z.string().min(1, 'Select a wallet'),
    amount: z.number().gte(smallestSendableValue, {
      message: `Must be greater than ${smallestSendableValue} KISTOs`,
    }),
    accepted: z.literal<boolean>(true, {
      error: () => ({
        message: 'You must accept that transactions cannot be reversed',
      }),
    }),
  })
  .refine((data) => data.from !== data.to, {
    message: 'Cannot send to the same wallet',
    path: ['to'],
  });
type TransactionForm = z.infer<typeof transactionSchema>;

const TransactionModal = () => {
  const [open, setOpen] = useState<boolean>(false);

  const wallets = useWalletStore((s) => s.wallets);
  const walletList = Object.values(wallets);
  const balances = useWalletStore((s) => s.balances);

  const signTransaction = useWalletStore((s) => s.signTransaction);
  const verifyTransaction = useWalletStore((s) => s.verifyTransaction);

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<TransactionForm>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      from: '',
      to: '',
      amount: 0,
      accepted: false,
    },
  });
  const fromWallet = watch('from');
  const toWallet = watch('to');
  const accepted = watch('accepted');
  const amount = watch('amount');
  const publicKey = walletList.find((w) => w.name === fromWallet)?.publicKey;

  const submitTransaction = async (stx: SignedTransaction) => {
    try {
      const res = await fetch(`${__API_URL__}/transaction/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...stx }),
      });
      const { data } = await res.json();
      if (data) {
        setOpen(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const onSubmit = ({ from, to, amount, accepted }: TransactionForm) => {
    if (!accepted) {
      return;
    }

    const fromWallet = walletList.find((w) => w.name === from);
    const toWallet = walletList.find((w) => w.name === to);

    if (!fromWallet) {
      console.log('Unable to find from wallet');
      return;
    }

    if (!toWallet) {
      console.log('Unable to find to wallet.');
      return;
    }

    if (!fromWallet.privateKey) {
      console.log('Unable to get private key for selected from wallet.');
      return;
    }

    const tx: Transaction = {
      from: fromWallet.publicKey,
      to: toWallet.publicKey,
      amount: kToT(amount),
      timestamp: Date.now(),
    };
    const { signature, hash } = signTransaction(tx, fromWallet.privateKey);
    const valid = verifyTransaction(hash, signature, fromWallet.publicKey);
    if (!valid) {
      console.log('Transaction is invalid!');
      return;
    }

    submitTransaction({
      ...tx,
      signature,
    });
  };

  useEffect(() => {
    if (!open) {
      reset();
    }
  }, [open]);

  const walletBalance = tToK(balances?.[publicKey!] || 0);
  const remainingBalance = walletBalance - amount;

  return (
    <Modal isOpen={open} onOpenChange={(open) => setOpen(open)}>
      <Button
        className="rounded-full w-8 h-8 transition-colors ease-in-out text-muted hover:text-foreground"
        variant="ghost"
      >
        <DollarSign size={18} />
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog>
            <Form onSubmit={handleSubmit(onSubmit)}>
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading className="text-xl">
                  Send Kisto Coin
                </Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <Controller
                  control={control}
                  name="from"
                  render={({ field }) => (
                    <ComboBox
                      selectedKey={field.value}
                      onSelectionChange={(key) => field.onChange(key)}
                    >
                      <Label>From Wallet</Label>
                      <ComboBox.InputGroup>
                        <Input
                          placeholder="Select FROM wallet..."
                          variant="secondary"
                        />
                        <ComboBox.Trigger />
                      </ComboBox.InputGroup>
                      <ComboBox.Popover>
                        <ListBox>
                          {walletList.map((wallet) => (
                            <ListBox.Item
                              key={wallet.publicKey}
                              id={wallet.name}
                              textValue={wallet.name}
                            >
                              {wallet.name}
                            </ListBox.Item>
                          ))}
                        </ListBox>
                      </ComboBox.Popover>
                    </ComboBox>
                  )}
                />
                {errors.from && (
                  <ErrorMessage>{errors.from.message}</ErrorMessage>
                )}

                <Controller
                  control={control}
                  name="to"
                  render={({ field }) => (
                    <ComboBox
                      className="mt-3"
                      selectedKey={field.value}
                      onSelectionChange={(key) => field.onChange(key)}
                    >
                      <Label>To Wallet</Label>
                      <ComboBox.InputGroup>
                        <Input
                          placeholder="Select TO wallet..."
                          variant="secondary"
                        />
                        <ComboBox.Trigger />
                      </ComboBox.InputGroup>
                      <ComboBox.Popover>
                        <ListBox>
                          {walletList.map((wallet) => (
                            <ListBox.Item
                              key={wallet.publicKey}
                              id={wallet.name}
                              textValue={wallet.name}
                            >
                              {wallet.name}
                            </ListBox.Item>
                          ))}
                        </ListBox>
                      </ComboBox.Popover>
                    </ComboBox>
                  )}
                />
                {errors.to && <ErrorMessage>{errors.to.message}</ErrorMessage>}

                <Controller
                  control={control}
                  name="amount"
                  render={({ field }) => (
                    <NumberField
                      minValue={0}
                      variant="secondary"
                      className="mt-3"
                      value={field.value}
                      onChange={(value) => field.onChange(value)}
                      isDisabled={!fromWallet}
                    >
                      <Label>Amount</Label>
                      <NumberField.Group>
                        <NumberField.Input />
                      </NumberField.Group>
                    </NumberField>
                  )}
                />
                {errors.amount && (
                  <ErrorMessage>{errors.amount.message}</ErrorMessage>
                )}

                <Table className="mt-3">
                  <Table.Content>
                    <Table.Header>
                      <Table.Column isRowHeader id="walletBalance">
                        Wallet Balance
                      </Table.Column>
                      <Table.Column id="remainingBalance">
                        Remaining Balance
                      </Table.Column>
                    </Table.Header>
                    <Table.Body>
                      <Table.Row>
                        <Table.Cell>{walletBalance}</Table.Cell>
                        <Table.Cell>{remainingBalance}</Table.Cell>
                      </Table.Row>
                    </Table.Body>
                  </Table.Content>
                </Table>

                <Controller
                  control={control}
                  name="accepted"
                  render={({ field }) => (
                    <Checkbox
                      className="mt-3"
                      variant="secondary"
                      isSelected={field.value}
                      onChange={field.onChange}
                    >
                      <Checkbox.Control>
                        <Checkbox.Indicator />
                      </Checkbox.Control>
                      <Checkbox.Content>
                        <Label>
                          I accept that this transaction cannot be reversed
                        </Label>
                      </Checkbox.Content>
                    </Checkbox>
                  )}
                />
                {errors.accepted && (
                  <ErrorMessage>{errors.accepted.message}</ErrorMessage>
                )}

                <Button
                  variant="primary"
                  className="mt-12 w-full"
                  type="submit"
                  isDisabled={!accepted || !fromWallet || !amount || !toWallet}
                >
                  Send
                </Button>
              </Modal.Body>
            </Form>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default TransactionModal;
