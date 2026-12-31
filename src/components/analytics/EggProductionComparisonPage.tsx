import { Box, Heading, HStack, SimpleGrid, Skeleton, Stack, Text } from '@chakra-ui/react';
import { useMemo, useState } from 'react';
import { useGetEggProductionComparison } from '../../hooks/Analytics';
import { getCurrentMonth, getPreviousMonth } from '../../utils/month';
import ComparisonCard from '../common/ComparisonCard';
import MonthSelect from '../common/MonthSelect';
import PageHeader from '../common/PageHeader';
import type { AnalyticsEggProductionSizeMetricsResponse } from '../../entity/response/AnalyticsEggProductionComparisonResponse';

const SIZE_ORDER = ['small', 'medium', 'large', 'xlarge'] as const;

const formatCount = (value: number) => Math.round(value).toLocaleString();
const formatAverage = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 2, minimumFractionDigits: 0 });

const METRICS = [
  { key: 'peak', label: 'Peak', format: formatCount },
  { key: 'lowest', label: 'Lowest', format: formatCount },
  { key: 'average', label: 'Average', format: formatAverage },
  { key: 'total', label: 'Total', format: formatCount },
] as const;

const titleCaseSize = (size: string) => size.charAt(0).toUpperCase() + size.slice(1);

const bySizeMap = (sizes: AnalyticsEggProductionSizeMetricsResponse[]) => {
  const m = new Map<string, AnalyticsEggProductionSizeMetricsResponse>();
  for (const s of sizes) m.set((s.size ?? '').toLowerCase(), s);
  return m;
};

const EggProductionComparisonPage = () => {
  const [fromMonth, setFromMonth] = useState(() => getPreviousMonth(getCurrentMonth()));
  const [toMonth, setToMonth] = useState(getCurrentMonth);

  const { data, isLoading, isError, error } = useGetEggProductionComparison({
    fromYear: fromMonth.year,
    fromMonth: fromMonth.month,
    toYear: toMonth.year,
    toMonth: toMonth.month,
  });

  const fromBySize = useMemo(() => bySizeMap(data?.from.sizes ?? []), [data?.from.sizes]);
  const toBySize = useMemo(() => bySizeMap(data?.to.sizes ?? []), [data?.to.sizes]);

  return (
    <Stack gap="6">
      <PageHeader title="Egg Production Comparison" description="Compare production for each egg size between two months." backTo="/admin/analytics" backLabel="Back to analytics">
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

      {isLoading || data
        ? SIZE_ORDER.map((size) => {
            const from = fromBySize.get(size);
            const to = toBySize.get(size);

            return (
              <Box key={size}>
                <Heading as="h2" size="md" mb="3">
                  {titleCaseSize(size)}
                </Heading>
                <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4">
                  {METRICS.map(({ key, label, format }) => (
                    <Skeleton key={key} loading={isLoading} rounded="2xl">
                      <ComparisonCard
                        label={label}
                        fromMonth={fromMonth}
                        toMonth={toMonth}
                        fromValue={from?.[key] ?? 0}
                        toValue={to?.[key] ?? 0}
                        formatValue={format}
                      />
                    </Skeleton>
                  ))}
                </SimpleGrid>
              </Box>
            );
          })
        : null}
    </Stack>
  );
};

export default EggProductionComparisonPage;
