import { Box, Flex, Heading, Skeleton, Text } from '@chakra-ui/react';
import { useMemo } from 'react';

import { useGetEggProductionMonth } from '../../hooks/Dashboard';
import Card from '../common/Card';
import EggSizeLineChart from '../common/EggSizeLineChart';
import type { EggProductionChartPoint, EggProductionMonthResponse } from '../../entity/response/EggProductionResponse';

export type EggProductionChartProps = {
  year: number;
  /** Month number 1-12 */
  month: number;
};

const toChartPoints = (resp: EggProductionMonthResponse): EggProductionChartPoint[] => {
  return resp.days
    .map((d) => ({
      day: new Date(d.date).getDate(),
      ...d.totals,
    }))
    .sort((a, b) => a.day - b.day);
};

const EggProductionChart = ({ year, month }: EggProductionChartProps) => {
  const { data, isLoading, isError, error } = useGetEggProductionMonth({
    year,
    month,
  });

  const chartData = useMemo(() => (data ? toChartPoints(data) : []), [data]);

  return (
    <Card>
      <Flex justify="space-between" align="center" gap="3" mb="3" flexWrap="wrap">
        <Heading as="h2" size="md">
          Daily Egg Production (by size)
        </Heading>
      </Flex>

      {isError && (
        <Text fontSize="sm" mb="2" color="fg.error">
          Failed to load egg production{error?.message ? `: ${error.message}` : '.'}
        </Text>
      )}

      <Skeleton loading={isLoading} height="320px" rounded="md">
        <Box width="100%" height="320px">
          {!isLoading && !isError && chartData.length === 0 ? (
            <Flex height="100%" align="center" justify="center">
              <Text fontSize="sm" color="fg.muted">
                No data for this month.
              </Text>
            </Flex>
          ) : null}

          {!isError ? (
            <EggSizeLineChart data={chartData} xKey="day" />
          ) : (
            <Box width="100%" height="100%" />
          )}
        </Box>
      </Skeleton>
    </Card>
  );
};

export default EggProductionChart;
