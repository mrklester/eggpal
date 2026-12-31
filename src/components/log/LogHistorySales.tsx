import { Text } from '@chakra-ui/react';
import type { SalesHistoryItemResponse } from '../../entity/response/LogHistoryResponse';
import { useHistorySearch } from '../../hooks/HistorySearch';
import { useGetSalesHistory } from '../../hooks/Log';
import LogHistoryView, { type HistoryColumn } from './LogHistoryView';

const COLUMNS: HistoryColumn<SalesHistoryItemResponse>[] = [
  { header: 'Date', render: (item) => item.date },
  { header: 'Egg Size', render: (item) => <Text textTransform="capitalize">{item.eggSize}</Text> },
  { header: 'Amount', render: (item) => <Text fontWeight="semibold">₱{item.amount.toLocaleString()}</Text>, numeric: true },
];

const LogHistorySales = () => {
  const history = useHistorySearch();
  const { data, isLoading, isError } = useGetSalesHistory(history.params);

  return (
    <LogHistoryView
      title="Sales History"
      searchPlaceholder="Search by egg size"
      emptyText="No sales logs found."
      errorText="Error loading sales history."
      columns={COLUMNS}
      history={history}
      data={data}
      isLoading={isLoading}
      isError={isError}
    />
  );
};

export default LogHistorySales;
