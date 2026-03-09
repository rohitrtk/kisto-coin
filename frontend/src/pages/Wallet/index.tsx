import { useEffect, useState } from 'react';
import {
  Button,
  Table,
  Label,
  Description,
  EmptyState,
  ButtonGroup,
  Dropdown,
  Header,
} from '@heroui/react';
import {
  BrushCleaning,
  ChevronRight,
  CopyIcon,
  DownloadIcon,
  EyeIcon,
  EyeOffIcon,
  PickaxeIcon,
  TrashIcon,
} from 'lucide-react';
import type { APIResponse, Wallet as WalletType } from '@/types';
import useCopyText from '@/hooks/useCopyText';
import useWalletStore from '@/store/walletStore';
import { tToK } from '@/util';
import CreateWallet from '@/components/CreateWallet';
import LoadWallet from '@/components/LoadWallet';
import RemoveWalletModal from '@/components/RemoveWalletModal';

const Wallet = () => {
  const [visiblePrivateKeys, setVisiblePrivateKeys] = useState<Set<string>>(
    new Set(),
  );
  const [walletToRemove, setWalletToRemove] = useState<string | null>(null);

  const setBalances = useWalletStore((s) => s.setBalances);
  const balances = useWalletStore((s) => s.balances);
  const wallets = useWalletStore((s) => s.wallets);
  const walletList = Object.values(wallets);
  const { copyText } = useCopyText();

  const downloadWallet = (wallet: WalletType) => {
    const data = JSON.stringify(wallet, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `${wallet.name}.json`);
    document.body.append(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const toggleShowPrivateKey = (key: string) => {
    setVisiblePrivateKeys((prev) => {
      const updated = new Set(prev);
      updated.has(key) ? updated.delete(key) : updated.add(key);
      return updated;
    });
  };

  const fetchBalances = async () => {
    try {
      const addresses = walletList.map((wallet) => wallet.publicKey);
      const res = await fetch(`${__API_URL__}/blockchain/getBalances`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(addresses),
      });
      const { data } = (await res.json()) as APIResponse<
        Record<string, number>
      >;
      setBalances(data);
    } catch (err) {
      console.error(err);
    }
  };

  const mineLatestBlock = async (mineWithAddress: string) => {
    try {
      const res = await fetch(
        `${__API_URL__}/blockchain/mineLatestBlock/${mineWithAddress}`,
      );
      const { data } = (await res.json()) as APIResponse<boolean>;
      if (data) {
        fetchBalances();
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBalances();
    const interval = setInterval(fetchBalances, 60 * 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <div className="flex justify-between items-center max-w-6xl">
        <h1 className="text-3xl tracking-tight">Wallets</h1>
        <div>
          <CreateWallet />
          <LoadWallet />
        </div>
      </div>
      <Table className="mt-3">
        <Table.ResizableContainer className="max-h-100">
          <Table.Content className="w-full">
            <Table.Header>
              <Table.Column
                id="actions"
                minWidth={100}
                defaultWidth={100}
                className="text-center"
              >
                Actions
              </Table.Column>
              <Table.Column id="walletNumber" minWidth={50} defaultWidth={50}>
                #
              </Table.Column>
              <Table.Column
                isRowHeader
                id="walletName"
                minWidth={125}
                defaultWidth={125}
              >
                Wallet Name
                <Table.ColumnResizer />
              </Table.Column>
              <Table.Column id="balance" minWidth={150} defaultWidth={150}>
                Balance (KC)
                <Table.ColumnResizer />
              </Table.Column>
              <Table.Column id="publicKey" minWidth={150}>
                Public Key
                <Table.ColumnResizer />
              </Table.Column>
              <Table.Column id="privateKey" minWidth={150}>
                Private Key
                <Table.ColumnResizer />
              </Table.Column>
            </Table.Header>
            <Table.Body
              renderEmptyState={() => (
                <EmptyState className="flex h-full w-full flex-col items-center justify-center gap-4 text-center">
                  <BrushCleaning size={24} className="text-muted" />
                  <span className="text-muted">No wallets found</span>
                </EmptyState>
              )}
            >
              {walletList.map((wallet, index) => {
                const privateKeyVisible = visiblePrivateKeys.has(
                  wallet.privateKey,
                );

                return (
                  <Table.Row key={wallet.publicKey}>
                    <Table.Cell className="text-center">
                      <Dropdown>
                        <Button
                          variant="outline"
                          className="rounded-full w-8 h-8 shadow-md"
                        >
                          <ChevronRight size={18} />
                        </Button>
                        <Dropdown.Popover placement="right">
                          <Dropdown.Menu>
                            <Dropdown.Section>
                              <Header>Actions</Header>
                              <Dropdown.Item
                                id="mine"
                                textValue="Mine Block"
                                onAction={() =>
                                  mineLatestBlock(wallet.publicKey)
                                }
                              >
                                <PickaxeIcon size={18} className="text-muted" />
                                <div className="flex flex-col">
                                  <Label>Mine Latest Block</Label>
                                  <Description>
                                    Mine the latest block of transactions
                                  </Description>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item
                                id="download"
                                textValue="Download"
                                onAction={() => downloadWallet(wallet)}
                              >
                                <DownloadIcon
                                  size={18}
                                  className="text-muted"
                                />
                                <div className="flex flex-col">
                                  <Label>Download Wallet</Label>
                                  <Description>Backup this wallet</Description>
                                </div>
                              </Dropdown.Item>
                            </Dropdown.Section>
                            <Dropdown.Section>
                              <Header>Danger Zone</Header>
                              <Dropdown.Item
                                id="delete"
                                textValue="Delete Wallet"
                                variant="danger"
                                onAction={() =>
                                  setWalletToRemove(wallet.publicKey)
                                }
                              >
                                <TrashIcon size={18} className="text-danger" />
                                <div className="flex flex-col">
                                  <Label className="text-danger">
                                    Delete Wallet
                                  </Label>
                                  <Description>
                                    Delete this wallet from existance
                                  </Description>
                                </div>
                              </Dropdown.Item>
                            </Dropdown.Section>
                          </Dropdown.Menu>
                        </Dropdown.Popover>
                      </Dropdown>
                    </Table.Cell>
                    <Table.Cell className="font-code">{index}</Table.Cell>
                    <Table.Cell className="font-code">{wallet.name}</Table.Cell>
                    <Table.Cell className="font-code">
                      {balances?.[wallet.publicKey]
                        ? tToK(balances[wallet.publicKey])
                        : 0}
                    </Table.Cell>
                    <Table.Cell>
                      <div className="truncate flex items-center gap-3">
                        <Button
                          variant="outline"
                          className="rounded-full w-8 h-8 shadow-sm"
                          onClick={() => copyText(wallet.publicKey)}
                        >
                          <CopyIcon size={8} />
                        </Button>
                        <pre>{wallet.publicKey}</pre>
                      </div>
                    </Table.Cell>
                    <Table.Cell className="truncate">
                      <div className="truncate flex items-center gap-3">
                        <ButtonGroup>
                          <Button
                            variant="outline"
                            className="w-8 h-8 rounded-l-full shadow-sm"
                            onClick={() => copyText(wallet.privateKey)}
                          >
                            <CopyIcon size={8} />
                          </Button>
                          <Button
                            variant="outline"
                            className="w-8 h-8 rounded-r-full shadow-sm"
                            onClick={() =>
                              toggleShowPrivateKey(wallet.privateKey)
                            }
                          >
                            {privateKeyVisible ? (
                              <EyeOffIcon size={8} />
                            ) : (
                              <EyeIcon size={8} />
                            )}
                          </Button>
                        </ButtonGroup>
                        <input
                          className="font-code w-full text-sm"
                          type={privateKeyVisible ? 'text' : 'password'}
                          readOnly
                          value={wallet.privateKey}
                        />
                      </div>
                    </Table.Cell>
                  </Table.Row>
                );
              })}
            </Table.Body>
          </Table.Content>
        </Table.ResizableContainer>
      </Table>
      <RemoveWalletModal
        walletToRemove={walletToRemove}
        closeModal={() => setWalletToRemove(null)}
      />
    </>
  );
};

export default Wallet;
