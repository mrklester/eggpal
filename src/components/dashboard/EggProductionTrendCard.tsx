import { Flex, Heading, Skeleton, Text } from '@chakra-ui/react';
import { useState } from 'react';
import { useGetEggProductionTrend } from '../../hooks/Analytics';
import { getCurrentMonth } from '../../utils/month';
import AverageEggsChart from '../common/AverageEggsChart';
import Card from '../common/Card';
import MonthRangeSelect from '../common/MonthRangeSelect';

/** Always ends with the current month, whatever month is picked on the dashboard. */
const EggProductionTrendCard = () => {
  const [range, setRange] = useState(6);
  const { data, isLoading, isError, error } = useGetEggProductionTrend({ ...getCurrentMonth(), months: range });
  const hasLogs = data?.some((month) => month.daysLogged > 0);

  return (
    <Card>
      <Flex justify="space-between" align="center" gap="3" mb="3" flexWrap="wrap">
        <Heading as="h2" size="md">
          Average eggs per day, last {range} months
        </Heading>
        <MonthRangeSelect value={range} onChange={setRange} />
      </Flex>

      {isLoading ? <Skeleton height="320px" rounded="md" /> : null}
      {isError ? (
        <Text fontSize="sm" color="fg.error">
          Failed to load egg production{error?.message ? `: ${error.message}` : '.'}
        </Text>
      ) : null}
      {data && hasLogs ? <AverageEggsChart months={data} /> : null}
      {data && !hasLogs ? (
        <Text fontSize="sm" color="fg.muted">
          No harvest logs in the last {range} months.
        </Text>
      ) : null}
    </Card>
  );
};

export default EggProductionTrendCard;
