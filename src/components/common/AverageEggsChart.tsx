import { Box } from '@chakra-ui/react';
import type { AnalyticsEggProductionTrendMonthResponse } from '../../entity/response/AnalyticsEggProductionTrendResponse';
import { formatShortYearMonth } from '../../utils/month';
import EggSizeLineChart from './EggSizeLineChart';

/** Average eggs per logged day, so an unfinished month can be compared fairly with a full one. */
const toDailyAverage = (month: AnalyticsEggProductionTrendMonthResponse) => {
  const average = (total: number) => (month.daysLogged > 0 ? Math.round((total / month.daysLogged) * 10) / 10 : null);
  return {
    label: formatShortYearMonth(month),
    small: average(month.small),
    medium: average(month.medium),
    large: average(month.large),
    xlarge: average(month.xlarge),
  };
};

const AverageEggsChart = ({ months }: { months: AnalyticsEggProductionTrendMonthResponse[] }) => (
  <Box height="320px">
    <EggSizeLineChart data={months.map(toDailyAverage)} xKey="label" showDots />
  </Box>
);

export default AverageEggsChart;
