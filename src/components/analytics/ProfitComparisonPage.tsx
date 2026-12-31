import { HStack, SimpleGrid, Skeleton, Stack, Text } from '@chakra-ui/react';
import { useState } from 'react';
import { useGetProfitComparison } from '../../hooks/Analytics';
import { getCurrentMonth, getPreviousMonth } from '../../utils/month';
import ComparisonCard from '../common/ComparisonCard';
import MonthSelect from '../common/MonthSelect';
import PageHeader from '../common/PageHeader';

const formatCurrency = (value: number) => `₱${Math.round(value).toLocaleString()}`;

const ProfitComparisonPage = () => {
  const [fromMonth, setFromMonth] = useState(() => getPreviousMonth(getCurrentMonth()));
  const [toMonth, setToMonth] = useState(getCurrentMonth);

  const { data, isLoading, isError, error } = useGetProfitComparison({
    fromYear: fromMonth.year,
    fromMonth: fromMonth.month,
    toYear: toMonth.year,
    toMonth: toMonth.month,
  });

  const fromSales = data?.from.totals.sales ?? 0;
  const fromExpenses = data?.from.totals.expenses ?? 0;
  const toSales = data?.to.totals.sales ?? 0;
  const toExpenses = data?.to.totals.expenses ?? 0;

  const fromProfit = fromSales - fromExpenses;
  const toProfit = toSales - toExpenses;

  const metrics = [
    { label: 'Profit', from: fromProfit, to: toProfit },
    { label: 'Expenses', from: fromExpenses, to: toExpenses },
    { label: 'Sales', from: fromSales, to: toSales },
  ];

  return (
    <Stack gap="6">
      <PageHeader title="Profit Comparison" description="Compare Profit, Expenses, and Sales between two months." backTo="/admin/analytics" backLabel="Back to analytics">
        <HStack gap="3">
          <MonthSelect label="From Month" ariaLabel="Select from month" value={fromMonth} onChange={setFromMonth} />
          <MonthSelect label="To Month" ariaLabel="Select to month" value={toMonth} onChange={setToMonth} />
        </HStack>
      </PageHeader>

      {isError && (
        <Text fontSize="sm" color="fg.error">
          Failed to load comparison{error?.message ? `: ${error.message}` : '.'}
        </Text>
      )}

      {isLoading || data ? (
        <SimpleGrid columns={{ base: 1, lg: 3 }} gap="4">
          {metrics.map(({ label, from, to }) => (
            <Skeleton key={label} loading={isLoading} rounded="2xl">
              <ComparisonCard
                label={label}
                fromMonth={fromMonth}
                toMonth={toMonth}
                fromValue={from}
                toValue={to}
                formatValue={formatCurrency}
              />
            </Skeleton>
          ))}
        </SimpleGrid>
      ) : null}
    </Stack>
  );
};

export default ProfitComparisonPage;
