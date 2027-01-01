import { Text } from '@chakra-ui/react';
import type { HarvestHistoryItemResponse } from '../../entity/response/LogHistoryResponse';
import { useHistorySearch } from '../../hooks/HistorySearch';
import { useGetHarvestHistory } from '../../hooks/Log';
import LogHistoryView, { type HistoryColumn } from './LogHistoryView';
import TotalEggsTrendCard from './TotalEggsTrendCard';

const COLUMNS: HistoryColumn<HarvestHistoryItemResponse>[] = [
  { header: 'Date', render: (item) => item.date },
  { header: 'Small', render: (item) => item.small, numeric: true },
  { header: 'Medium', render: (item) => item.medium, numeric: true },
  { header: 'Large', render: (item) => item.large, numeric: true },
  { header: 'XLarge', render: (item) => item.xlarge, numeric: true },
  { header: 'Total', render: (item) => <Text fontWeight="semibold">{item.totalQuantity}</Text>, numeric: true },
];

const LogHistoryHarvest = () => {
  const history = useHistorySearch();
  const { data, isLoading, isError } = useGetHarvestHistory(history.params);

  return (
    <LogHistoryView
      title="Harvest History"
      searchPlaceholder="Search by date (YYYY-MM-DD)"
      emptyText="No harvest logs found."
      errorText="Error loading harvest history."
      columns={COLUMNS}
      history={history}
      data={data}
      isLoading={isLoading}
      isError={isError}
    >
      <TotalEggsTrendCard />
    </LogHistoryView>
  );
};

export default LogHistoryHarvest;
