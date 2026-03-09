import type { APIResponse, L2Block } from '@/types';
import { shortenHash, timestampToDateString, tToK } from '@/util';
import { EmptyState, Spinner, Surface, Table } from '@heroui/react';
import { BrushCleaning } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router';

const ViewBlock = () => {
  const { blockHeight } = useParams();

  const [blockData, setBlockData] = useState<L2Block | null>(null);

  const fetchBlockData = async (height: string) => {
    try {
      const res = await fetch(`${__API_URL__}/block/${height}`, {
        method: 'GET',
      });

      if (res.status === 200) {
        const { data } = (await res.json()) as APIResponse<L2Block>;
        setBlockData(data);
      } else if (res.status === 404) {
        console.log('Todo: 404 block');
      } else if (res.status === 400) {
        console.log('Todo: 400 block');
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!blockHeight) {
      return;
    }

    fetchBlockData(blockHeight);
  }, [blockHeight]);

  return (
    <>
      <h1 className="text-3xl tracking-tight">Block #{blockHeight}</h1>
      <Surface
        className="flex gap-3 mt-3 p-3 justify-between rounded-2xl"
        variant="secondary"
      >
        {blockData ? (
          <>
            <div className="flex flex-col">
              <h3 className="text-lg">Block Height</h3>
              <div className="text-sm font-code">{blockData.height}</div>
            </div>

            <div className="flex flex-col">
              <h3>Block Hash</h3>
              <div className="text-sm font-code">
                {shortenHash(blockData.hash)}
              </div>
            </div>

            <div className="flex flex-col">
              <h3>Prev Block Hash</h3>
              <div className="text-sm font-code">
                {blockData.miner === 'Genesis'
                  ? blockData.previousHash
                  : shortenHash(blockData.previousHash)}
              </div>
            </div>

            <div className="flex flex-col">
              <h3>Miner</h3>
              <div className="text-sm font-code">
                {blockData.miner === 'Genesis'
                  ? blockData.miner
                  : shortenHash(blockData.miner)}
              </div>
            </div>

            <div className="flex flex-col">
              <h3>Nonce</h3>
              <div className="text-sm font-code">{blockData.nonce}</div>
            </div>

            <div className="flex flex-col">
              <h3>Timestamp</h3>
              <div className="text-sm font-code">
                {timestampToDateString(blockData.timestamp)}
              </div>
            </div>
          </>
        ) : (
          <Spinner size="xl" />
        )}
      </Surface>
      <Table className="mt-3">
        <Table.ResizableContainer className="max-h-100">
          <Table.Content className="w-full">
            <Table.Header>
              <Table.Column isRowHeader id="amount" minWidth={150}>
                Amount (KC)
                <Table.ColumnResizer />
              </Table.Column>
              <Table.Column id="from" minWidth={150}>
                From
                <Table.ColumnResizer />
              </Table.Column>
              <Table.Column id="to" minWidth={150}>
                To
                <Table.ColumnResizer />
              </Table.Column>
              <Table.Column id="timestamp" minWidth={150}>
                Timestamp
                <Table.ColumnResizer />
              </Table.Column>
            </Table.Header>
            <Table.Body
              renderEmptyState={() => (
                <EmptyState className="flex h-full w-full flex-col items-center justify-center gap-4 text-center">
                  <BrushCleaning size={24} className="text-muted" />
                  <span className="text-muted">No Transactions found</span>
                </EmptyState>
              )}
            >
              {blockData?.transactions.map((data) => (
                <Table.Row key={data.timestamp} className="font-code">
                  <Table.Cell>{tToK(data.amount)}</Table.Cell>
                  <Table.Cell className="truncate">
                    {data.from || 'Reward'}
                  </Table.Cell>
                  <Table.Cell className="truncate">{data.to}</Table.Cell>
                  <Table.Cell className="truncate">
                    {timestampToDateString(data.timestamp)}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ResizableContainer>
      </Table>
    </>
  );
};

export default ViewBlock;
