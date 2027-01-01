import type { ReactNode } from 'react';
import { Button, Flex, HStack, Input, Skeleton, Stack, Table, Text } from '@chakra-ui/react';
import type { PagedResponse } from '../../entity/response/PagedResponse';
import type { HistorySearch } from '../../hooks/HistorySearch';
import Card from '../common/Card';
import PageHeader from '../common/PageHeader';

export type HistoryColumn<T> = {
  header: string;
  render: (item: T) => ReactNode;
  numeric?: boolean;
};

type LogHistoryViewProps<T> = {
  title: string;
  searchPlaceholder: string;
  emptyText: string;
  errorText: string;
  columns: HistoryColumn<T>[];
  history: HistorySearch;
  data?: PagedResponse<T>;
  isLoading: boolean;
  isError: boolean;
  /** Extra content above the table, such as a chart. */
  children?: ReactNode;
};

const LogHistoryView = <T extends { id: number }>({
  title,
  searchPlaceholder,
  emptyText,
  errorText,
  columns,
  history,
  data,
  isLoading,
  isError,
  children,
}: LogHistoryViewProps<T>) => {
  const { page, setPage, searchInput, setSearchInput, submitSearch, params } = history;
  const items = data?.items ?? [];
  const totalPages = Math.max(1, Math.ceil((data?.totalCount ?? 0) / params.pageSize));

  return (
    <Stack gap="6">
      <PageHeader title={title} backTo="/admin/log-history" backLabel="Back to log history" />

      {children}

      <Card p="0" overflow="hidden">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitSearch();
          }}
        >
          <HStack gap="2" p="4" borderBottomWidth="1px">
            <Input
              maxW="sm"
              rounded="lg"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
            />
            <Button type="submit" rounded="lg">
              Search
            </Button>
          </HStack>
        </form>

        {isLoading ? (
          <Stack gap="3" p="4">
            <Skeleton height="10" rounded="md" />
            <Skeleton height="10" rounded="md" />
            <Skeleton height="10" rounded="md" />
          </Stack>
        ) : isError ? (
          <Text p="8" textAlign="center" fontSize="sm" color="fg.error">
            {errorText}
          </Text>
        ) : items.length === 0 ? (
          <Text p="8" textAlign="center" fontSize="sm" color="fg.muted">
            {emptyText}
          </Text>
        ) : (
          <Table.ScrollArea>
            <Table.Root size={{ base: 'sm', md: 'md' }}>
              <Table.Header>
                <Table.Row bg="bg.subtle">
                  {columns.map(({ header, numeric }) => (
                    <Table.ColumnHeader key={header} color="fg.muted" textAlign={numeric ? 'end' : 'start'}>
                      {header}
                    </Table.ColumnHeader>
                  ))}
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {items.map((item) => (
                  <Table.Row key={item.id} bg="transparent">
                    {columns.map(({ header, render, numeric }) => (
                      <Table.Cell
                        key={header}
                        whiteSpace="nowrap"
                        textAlign={numeric ? 'end' : 'start'}
                        fontVariantNumeric="tabular-nums"
                      >
                        {render(item)}
                      </Table.Cell>
                    ))}
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.ScrollArea>
        )}

        <Flex justify="space-between" align="center" p="4" borderTopWidth="1px">
          <Button
            variant="outline"
            colorPalette="gray"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
          >
            Prev
          </Button>
          <Text fontSize="sm" color="fg.muted">
            Page {page} / {totalPages}
          </Text>
          <Button
            variant="outline"
            colorPalette="gray"
            size="sm"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
          >
            Next
          </Button>
        </Flex>
      </Card>
    </Stack>
  );
};

export default LogHistoryView;
