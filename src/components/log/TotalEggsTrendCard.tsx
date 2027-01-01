import { Box, Flex, Heading, Skeleton, Text } from '@chakra-ui/react';
import { useState } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { AnalyticsEggProductionTrendMonthResponse } from '../../entity/response/AnalyticsEggProductionTrendResponse';
import { useGetEggProductionTrend } from '../../hooks/Analytics';
import { AXIS_COLOR, GRID_COLOR, TOOLTIP_STYLE } from '../../utils/chartTheme';
import { formatShortYearMonth, getCurrentMonth } from '../../utils/month';
import Card from '../common/Card';
import ChangeBadge from '../common/ChangeBadge';
import MonthRangeSelect from '../common/MonthRangeSelect';

const LINE_COLOR = 'var(--chakra-colors-blue-solid)';

const formatPerDay = (value: number) => `${value.toLocaleString(undefined, { maximumFractionDigits: 1 })}/day`;

/** All sizes together, per logged day, so an unfinished month doesn't look like a drop. */
const getDailyTotal = ({ small, medium, large, xlarge, daysLogged }: AnalyticsEggProductionTrendMonthResponse) =>
  (small + medium + large + xlarge) / daysLogged;

const TotalEggsTrendCard = () => {
  const [range, setRange] = useState(6);
  const { data, isLoading, isError, error } = useGetEggProductionTrend({ ...getCurrentMonth(), months: range });

  const months = data ?? [];
  const loggedMonths = months.filter((month) => month.daysLogged > 0);
  const [previous, latest] = loggedMonths.slice(-2);
  const points = months.map((month) => ({
    label: formatShortYearMonth(month),
    total: month.daysLogged > 0 ? Math.round(getDailyTotal(month) * 10) / 10 : null,
  }));

  return (
    <Card>
      <Flex justify="space-between" align="center" gap="3" mb="3" flexWrap="wrap">
        <Box>
          <Heading as="h2" size="md">
            Total eggs per day
          </Heading>
          <Text fontSize="sm" color="fg.muted">
            All sizes together, average for each month
          </Text>
        </Box>
        <MonthRangeSelect value={range} onChange={setRange} />
      </Flex>

      {isLoading ? <Skeleton height="260px" rounded="md" /> : null}
      {isError ? (
        <Text fontSize="sm" color="fg.error">
          Failed to load total eggs{error?.message ? `: ${error.message}` : '.'}
        </Text>
      ) : null}
      {data && loggedMonths.length === 0 ? (
        <Text fontSize="sm" color="fg.muted">
          No harvest logs in the last {range} months.
        </Text>
      ) : null}

      {previous && latest ? (
        <Flex align="center" gap="2" mb="3" flexWrap="wrap">
          <ChangeBadge fromValue={getDailyTotal(previous)} toValue={getDailyTotal(latest)} formatValue={formatPerDay} />
          <Text fontSize="sm" color="fg.muted">
            {formatShortYearMonth(latest)} compared with {formatShortYearMonth(previous)}
          </Text>
        </Flex>
      ) : null}
      {loggedMonths.length > 0 ? (
        <Box height="260px">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={points} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid vertical={false} stroke={GRID_COLOR} />
              <XAxis dataKey="label" stroke={AXIS_COLOR} fontSize={12} axisLine={false} tickLine={false} />
              <YAxis stroke={AXIS_COLOR} fontSize={12} width={36} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Line
                type="monotone"
                dataKey="total"
                name="Total eggs per day"
                stroke={LINE_COLOR}
                strokeWidth={2}
                dot
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      ) : null}
    </Card>
  );
};

export default TotalEggsTrendCard;
