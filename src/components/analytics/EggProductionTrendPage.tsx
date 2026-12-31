import { Box, Heading, SegmentGroup, SimpleGrid, Skeleton, Stack, Table, Text } from '@chakra-ui/react';
import { useState } from 'react';
import type { AnalyticsEggProductionTrendMonthResponse } from '../../entity/response/AnalyticsEggProductionTrendResponse';
import { useGetEggProductionTrend } from '../../hooks/Analytics';
import { EGG_SIZES } from '../../utils/eggSize';
import { formatShortYearMonth, formatYearMonth, getCurrentMonth } from '../../utils/month';
import Card from '../common/Card';
import ComparisonCard from '../common/ComparisonCard';
import EggSizeLineChart from '../common/EggSizeLineChart';
import PageHeader from '../common/PageHeader';

const RANGES = [
  { value: '6', label: '6 months' },
  { value: '12', label: '12 months' },
];

const formatPerDay = (value: number) => `${value.toLocaleString(undefined, { maximumFractionDigits: 1 })}/day`;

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

const EggProductionTrendPage = () => {
  const [range, setRange] = useState('6');
  const { data, isLoading, isError, error } = useGetEggProductionTrend({ ...getCurrentMonth(), months: Number(range) });

  const months = data ?? [];
  const [previous, latest] = months.filter((month) => month.daysLogged > 0).slice(-2);

  return (
    <Stack gap="6">
      <PageHeader
        title="Egg Production Trend"
        description="See if each egg size is going up or down, using average eggs per logged day."
        backTo="/admin/analytics"
        backLabel="Back to analytics"
      >
        <SegmentGroup.Root
          value={range}
          onValueChange={({ value }) => setRange(value ?? '6')}
          aria-label="Months to show"
          alignSelf={{ base: 'start', md: 'end' }}
        >
          <SegmentGroup.Indicator />
          <SegmentGroup.Items items={RANGES} />
        </SegmentGroup.Root>
      </PageHeader>

      {isError ? (
        <Text fontSize="sm" color="fg.error">
          Failed to load trend{error?.message ? `: ${error.message}` : '.'}
        </Text>
      ) : null}

      {isLoading ? <Skeleton height="320px" rounded="2xl" /> : null}

      {data && !previous ? (
        <Card>
          <Text fontSize="sm" color="fg.muted">
            No harvest logs in the last {range} months.
          </Text>
        </Card>
      ) : null}

      {previous ? (
        <>
          {latest ? (
            <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
              {EGG_SIZES.map(({ key, label }) => (
                <ComparisonCard
                  key={key}
                  label={label}
                  fromMonth={previous}
                  toMonth={latest}
                  fromValue={previous[key] / previous.daysLogged}
                  toValue={latest[key] / latest.daysLogged}
                  formatValue={formatPerDay}
                />
              ))}
            </SimpleGrid>
          ) : (
            <Text fontSize="sm" color="fg.muted">
              Log harvests in at least two months to see if production is going up or down.
            </Text>
          )}

          <Card>
            <Heading as="h2" size="md" mb="3">
              Average eggs per day
            </Heading>
            <Box height="320px">
              <EggSizeLineChart data={months.map(toDailyAverage)} xKey="label" showDots />
            </Box>
          </Card>

          <Card p="0" overflow="hidden">
            <Heading as="h2" size="md" p="5" pb="3">
              Total eggs per month
            </Heading>
            <Table.ScrollArea>
              <Table.Root size={{ base: 'sm', md: 'md' }}>
                <Table.Header>
                  <Table.Row bg="bg.subtle">
                    <Table.ColumnHeader color="fg.muted">Month</Table.ColumnHeader>
                    {EGG_SIZES.map(({ key, label }) => (
                      <Table.ColumnHeader key={key} color="fg.muted" textAlign="end">
                        {label}
                      </Table.ColumnHeader>
                    ))}
                    <Table.ColumnHeader color="fg.muted" textAlign="end">
                      Days logged
                    </Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {[...months].reverse().map((month) => (
                    <Table.Row key={formatYearMonth(month)} bg="transparent">
                      <Table.Cell whiteSpace="nowrap">{formatShortYearMonth(month)}</Table.Cell>
                      {EGG_SIZES.map(({ key }) => (
                        <Table.Cell key={key} textAlign="end" fontVariantNumeric="tabular-nums">
                          {month[key].toLocaleString()}
                        </Table.Cell>
                      ))}
                      <Table.Cell textAlign="end" color="fg.muted">
                        {month.daysLogged}
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>
            </Table.ScrollArea>
          </Card>
        </>
      ) : null}
    </Stack>
  );
};

export default EggProductionTrendPage;
