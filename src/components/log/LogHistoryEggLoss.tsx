import { Text } from '@chakra-ui/react';
import type { EggLossHistoryItemResponse } from '../../entity/response/LogHistoryResponse';
import { useHistorySearch } from '../../hooks/HistorySearch';
import { useGetEggLossHistory } from '../../hooks/Log';
import { getEggSizeLabel } from '../../utils/eggSize';
import LogHistoryView, { type HistoryColumn } from './LogHistoryView';

const COLUMNS: HistoryColumn<EggLossHistoryItemResponse>[] = [
  { header: 'Date', render: (item) => item.date },
  { header: 'Egg Size', render: (item) => getEggSizeLabel(item.eggSize) },
  { header: 'Reason', render: (item) => <Text textTransform="capitalize">{item.reason}</Text> },
  { header: 'Eggs', render: (item) => <Text fontWeight="semibold">{item.quantity}</Text>, numeric: true },
];

const LogHistoryEggLoss = () => {
  const history = useHistorySearch();
  const { data, isLoading, isError } = useGetEggLossHistory(history.params);

  return (
    <LogHistoryView
      title="Broken or Used Eggs History"
      searchPlaceholder="Search by size or reason"
      emptyText="No broken or used eggs logged."
      errorText="Error loading broken or used eggs history."
      columns={COLUMNS}
      history={history}
      data={data}
      isLoading={isLoading}
      isError={isError}
    />
  );
};

export default LogHistoryEggLoss;
