import type { APIResponse, L1Block, L2Block, Paginated } from '@/types';
import {
  Button,
  Description,
  Dropdown,
  EmptyState,
  Header,
  Label,
  Pagination,
  Table,
} from '@heroui/react';
import { BrushCleaning, ChevronRight, ViewIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { timestampToDateString } from '@/util';
import { useNavigate } from 'react-router';

const ROWS_PER_PAGE = 5;

const Home = () => {
  const [blockchainData, setBlockchainData] = useState<L1Block[]>([]);
  const [total, setTotal] = useState<number>(blockchainData.length);
  const [page, setPage] = useState<number>(1);

  const navigate = useNavigate();

  const start = (page - 1) * ROWS_PER_PAGE + 1;
  const end = Math.min(page * ROWS_PER_PAGE, total);
  const totalPages = Math.ceil(total / ROWS_PER_PAGE);

  useEffect(() => {
    fetchBlockchainData((page - 1) * ROWS_PER_PAGE, ROWS_PER_PAGE);
  }, [page]);

  const fetchBlockchainData = async (offset: number, count: number) => {
    try {
      const queryString = new URLSearchParams({
        offset: offset.toString(),
        count: count.toString(),
        level: '1',
      }).toString();
      const res = await fetch(
        `${__API_URL__}/blockchain/getBlockchain?${queryString}`,
        {
          method: 'GET',
        },
      );
      const { data } = (await res.json()) as APIResponse<Paginated<L2Block[]>>;
      setTotal(data.total);
      setBlockchainData(
        data.data.map((b) => ({
          hash: b.hash,
          height: b.height,
          miner: b.miner,
          nonce: b.nonce,
          previousHash: b.previousHash,
          timestamp: b.timestamp,
          txCount: b.transactions.length,
        })),
      );
      console.log(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <h1 className="text-3xl tracking-tight">Blockchain</h1>
      <div>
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
                <Table.Column
                  id="blockHeight"
                  minWidth={100}
                  defaultWidth={100}
                  isRowHeader
                >
                  Height
                </Table.Column>
                <Table.Column id="blockHash" minWidth={125}>
                  Hash
                  <Table.ColumnResizer />
                </Table.Column>
                <Table.Column id="prevBlockHash" minWidth={125}>
                  Prev Hash
                  <Table.ColumnResizer />
                </Table.Column>
                <Table.Column id="minedBy" minWidth={125}>
                  Miner
                  <Table.ColumnResizer />
                </Table.Column>
                <Table.Column id="minedAt" minWidth={200}>
                  Mined At
                  <Table.ColumnResizer />
                </Table.Column>
                <Table.Column id="transactionCount" minWidth={125}>
                  Tx Count
                </Table.Column>
                <Table.Column id="nonce" minWidth={100}>
                  Nonce
                </Table.Column>
              </Table.Header>
              <Table.Body
                renderEmptyState={() => (
                  <EmptyState className="flex h-full w-full flex-col items-center justify-center gap-4 text-center">
                    <BrushCleaning size={24} className="text-muted" />
                    <span className="text-muted">No blocks found</span>
                  </EmptyState>
                )}
              >
                {blockchainData.map((data) => (
                  <Table.Row key={data.height} className="font-code">
                    <Table.Cell className="text-center">
                      <Dropdown>
                        <Button
                          variant="outline"
                          className="rounded-full w-8 h-8"
                        >
                          <ChevronRight size={18} />
                        </Button>
                        <Dropdown.Popover placement="right">
                          <Dropdown.Menu
                            onAction={(key) => {
                              if (key === 'view') {
                                navigate(`${data.height}`);
                              }
                            }}
                          >
                            <Dropdown.Section>
                              <Header>Actions</Header>
                              <Dropdown.Item id="view" textValue="View Block">
                                <ViewIcon size={18} className="text-muted" />
                                <div className="flex flex-col">
                                  <Label>View Block</Label>
                                  <Description>
                                    View this blocks contents
                                  </Description>
                                </div>
                              </Dropdown.Item>
                            </Dropdown.Section>
                          </Dropdown.Menu>
                        </Dropdown.Popover>
                      </Dropdown>
                    </Table.Cell>
                    <Table.Cell>{data.height}</Table.Cell>
                    <Table.Cell className="truncate">{data.hash}</Table.Cell>
                    <Table.Cell className="truncate">
                      {data.previousHash}
                    </Table.Cell>
                    <Table.Cell className="truncate">{data.miner}</Table.Cell>
                    <Table.Cell className="truncate">
                      {timestampToDateString(data.timestamp)}
                    </Table.Cell>
                    <Table.Cell>{data.txCount}</Table.Cell>
                    <Table.Cell>{data.nonce}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </Table.ResizableContainer>
          <Table.Footer>
            <Pagination size="sm">
              <Pagination.Summary>
                {start} to {end} of {total} results
              </Pagination.Summary>
              <Pagination.Content>
                <Pagination.Item>
                  <Pagination.Previous
                    isDisabled={page === 1}
                    onPress={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    <Pagination.PreviousIcon />
                    Prev
                  </Pagination.Previous>
                </Pagination.Item>
                <Pagination.Item>{page}</Pagination.Item>
                <Pagination.Item>
                  <Pagination.Next
                    isDisabled={page === totalPages}
                    onPress={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next
                    <Pagination.NextIcon />
                  </Pagination.Next>
                </Pagination.Item>
              </Pagination.Content>
            </Pagination>
          </Table.Footer>
        </Table>
      </div>
    </>
  );
};

export default Home;
