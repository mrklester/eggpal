import { Skeleton, Stack, Text } from '@chakra-ui/react';
import { useState } from 'react';
import type { AnalyticsEggPriceInputsResponse } from '../../entity/response/AnalyticsEggPriceInputsResponse';
import { useGetEggPriceInputs } from '../../hooks/Analytics';
import { formatYearMonth, getCurrentMonth, getDaysSoFar, getPreviousMonth, type YearMonth } from '../../utils/month';
import MonthSelect from '../common/MonthSelect';
import PageHeader from '../common/PageHeader';
import EggPriceProfitabilityCard, { type EggPriceNumbers } from './EggPriceProfitabilityCard';

/** Rounds to 2 decimals. Missing data stays blank so it is not mistaken for a real zero. */
const toInput = (value: number) => (value > 0 ? String(Math.round(value * 100) / 100) : '');

const toNumbers = (logs: AnalyticsEggPriceInputsResponse | undefined, month: YearMonth): EggPriceNumbers => ({
  feedExpenses: toInput(logs?.feedExpenses ?? 0),
  daysLast: String(getDaysSoFar(month)),
  avgEggPrice: logs && logs.eggsSold > 0 ? toInput(logs.salesAmount / logs.eggsSold) : '',
  avgDailyProduction: logs && logs.daysLogged > 0 ? toInput(logs.eggsHarvested / logs.daysLogged) : '',
});

const getMissingLogs = (logs: AnalyticsEggPriceInputsResponse) =>
  [
    logs.feedExpenses > 0 ? null : 'feed expenses',
    logs.eggsSold > 0 ? null : 'sales with an egg count',
    logs.eggsHarvested > 0 ? null : 'harvests',
  ].filter((item) => item !== null);

const EggPriceProfitabilityPage = () => {
  // Start with the last full month: its feed cost and sales are complete.
  const [month, setMonth] = useState(() => getPreviousMonth(getCurrentMonth()));
  const { data, isLoading, isError, error } = useGetEggPriceInputs(month);
  const missingLogs = data ? getMissingLogs(data) : [];

  return (
    <Stack gap="6">
      <PageHeader
        title="Egg Price Profitability"
        description="Filled in from your logs for the month. Change any number to try a different price or feed cost."
        backTo="/admin/analytics"
        backLabel="Back to analytics"
      >
        <MonthSelect value={month} onChange={setMonth} ariaLabel="Select month" />
      </PageHeader>

      {isError ? (
        <Text fontSize="sm" color="fg.error">
          Failed to load your logs{error?.message ? `: ${error.message}` : '.'} You can still type your own numbers.
        </Text>
      ) : null}
      {missingLogs.length > 0 ? (
        <Text fontSize="sm" color="orange.fg">
          No {missingLogs.join(', ')} logged for {formatYearMonth(month)}. Type those numbers yourself.
        </Text>
      ) : null}

      {isLoading ? (
        <Skeleton height="240px" rounded="2xl" />
      ) : (
        <EggPriceProfitabilityCard key={formatYearMonth(month)} initialNumbers={toNumbers(data, month)} />
      )}
    </Stack>
  );
};

export default EggPriceProfitabilityPage;
