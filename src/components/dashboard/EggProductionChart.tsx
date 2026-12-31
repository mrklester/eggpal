import { Box, Flex, Heading, Skeleton, Text } from '@chakra-ui/react';
import { useMemo } from 'react';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import { useGetEggProductionMonth } from '../../hooks/Dashboard';
import type { EggProductionChartPoint, EggProductionMonthResponse } from '../../entity/response/EggProductionResponse';

export type EggProductionChartProps = {
  year: number;
  /** Month number 1-12 */
  month: number;
};

/** Chakra CSS variables, so the chart follows the active light/dark theme. */
const AXIS_COLOR = 'var(--chakra-colors-fg-muted)';
const GRID_COLOR = 'var(--chakra-colors-border)';
const TOOLTIP_STYLE = {
  backgroundColor: 'var(--chakra-colors-bg-panel)',
  borderColor: 'var(--chakra-colors-border)',
  color: 'var(--chakra-colors-fg)',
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
    <Box mt="6" borderWidth="1px" borderRadius="md" p="4">
      <Flex justify="space-between" align="center" gap="3" mb="3" flexWrap="wrap">
        <Heading size="sm">Daily Egg Production (by size)</Heading>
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
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 8, right: 16, left: -25, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />
                <XAxis dataKey="day" stroke={AXIS_COLOR} />
                <YAxis stroke={AXIS_COLOR} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Legend />

                <Line type="monotone" dataKey="small" name="Small" stroke="#3182CE" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="medium" name="Medium" stroke="#38A169" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="large" name="Large" stroke="#DD6B20" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="xlarge" name="XLarge" stroke="#805AD5" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <Box width="100%" height="100%" />
          )}
        </Box>
      </Skeleton>
    </Box>
  );
};

export default EggProductionChart;
