import { Text } from '@chakra-ui/react';
import type { ExpensesHistoryItemResponse } from '../../entity/response/LogHistoryResponse';
import { useHistorySearch } from '../../hooks/HistorySearch';
import { useGetExpensesHistory } from '../../hooks/Log';
import LogHistoryView, { type HistoryColumn } from './LogHistoryView';

const COLUMNS: HistoryColumn<ExpensesHistoryItemResponse>[] = [
  { header: 'Date', render: (item) => item.date },
  { header: 'Category', render: (item) => <Text textTransform="capitalize">{item.category}</Text> },
  { header: 'Amount', render: (item) => <Text fontWeight="semibold">₱{item.amount.toLocaleString()}</Text>, numeric: true },
];

const LogHistoryExpenses = () => {
  const history = useHistorySearch();
  const { data, isLoading, isError } = useGetExpensesHistory(history.params);

  return (
    <LogHistoryView
      title="Expenses History"
      searchPlaceholder="Search by category"
      emptyText="No expense logs found."
      errorText="Error loading expenses history."
      columns={COLUMNS}
      history={history}
      data={data}
      isLoading={isLoading}
      isError={isError}
    />
  );
};

export default LogHistoryExpenses;
