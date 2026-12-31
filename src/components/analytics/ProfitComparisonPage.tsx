import { Box, Flex, Heading, SimpleGrid, Skeleton, Stack, Text } from '@chakra-ui/react';
import { useMemo, useState } from 'react';
import { FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi';
import { useGetProfitComparison } from '../../hooks/Analytics';

const YEAR = 2026;

const MONTH_OPTIONS = [
  { label: 'January', month: 1 },
  { label: 'February', month: 2 },
  { label: 'March', month: 3 },
  { label: 'April', month: 4 },
  { label: 'May', month: 5 },
  { label: 'June', month: 6 },
  { label: 'July', month: 7 },
  { label: 'August', month: 8 },
  { label: 'September', month: 9 },
  { label: 'October', month: 10 },
  { label: 'November', month: 11 },
  { label: 'December', month: 12 },
] as const;

const getMonthLabel = (month: number) =>
  new Date(YEAR, month - 1, 1).toLocaleString(undefined, { month: 'long' });

const formatCurrency = (value: number) => `₱${Math.round(value).toLocaleString()}`;

type Change = {
  delta: number;
  percent: number | null;
  direction: 'up' | 'down' | 'flat';
};

const calcChange = (fromValue: number, toValue: number): Change => {
  const delta = toValue - fromValue;
  const direction: Change['direction'] = delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
  const percent =
    fromValue === 0 ? null : Math.abs(fromValue) > 0 ? (delta / Math.abs(fromValue)) * 100 : null;
  return { delta, percent, direction };
};

type MetricComparisonCardProps = {
  label: string;
  fromMonth: number;
  toMonth: number;
  fromValue: number;
  toValue: number;
};

const MetricComparisonCard = ({
  label,
  fromMonth,
  toMonth,
  fromValue,
  toValue,
}: MetricComparisonCardProps) => {
  const change = useMemo(() => calcChange(fromValue, toValue), [fromValue, toValue]);

  const changeColor =
    change.direction === 'up' ? 'green.fg' : change.direction === 'down' ? 'red.fg' : 'fg.muted';

  const changeBg =
    change.direction === 'up' ? 'bg.success' : change.direction === 'down' ? 'bg.error' : 'bg.muted';

  const changeText = (() => {
    if (change.direction === 'flat') return 'No change';
    const sign = change.delta > 0 ? '+' : '';
    const deltaText = `${sign}${formatCurrency(change.delta)}`;
    const percentText =
      change.percent === null ? 'N/A' : `${change.percent > 0 ? '+' : ''}${change.percent.toFixed(1)}%`;
    return `${deltaText} (${percentText})`;
  })();

  return (
    <Box borderWidth="1px" p="4" rounded="md" bg="bg.panel">
      <Flex justify="space-between" align="start" gap="3">
        <Stack gap="1">
          <Heading size="sm">{label}</Heading>
          <Text fontSize="sm" color="fg.muted">
            {getMonthLabel(fromMonth)} → {getMonthLabel(toMonth)}
          </Text>
        </Stack>

        <Flex
          align="center"
          gap="2"
          px="2.5"
          py="1.5"
          rounded="full"
          bg={changeBg}
          color={changeColor}
          fontSize="sm"
          fontWeight="semibold"
          whiteSpace="nowrap"
        >
          {change.direction === 'up' ? <FiArrowUpRight /> : change.direction === 'down' ? <FiArrowDownRight /> : null}
          <Text as="span">{changeText}</Text>
        </Flex>
      </Flex>

      <Flex mt="4" gap="3" flexWrap="wrap">
        <Box flex="1" minW="180px" borderWidth="1px" rounded="md" p="3" borderColor="border">
          <Text fontSize="xs" color="fg.muted" fontWeight="semibold">
            From ({getMonthLabel(fromMonth)} {YEAR})
          </Text>
          <Text mt="1" fontSize="lg" fontWeight="semibold">
            {formatCurrency(fromValue)}
          </Text>
        </Box>
        <Box flex="1" minW="180px" borderWidth="1px" rounded="md" p="3" borderColor="border">
          <Text fontSize="xs" color="fg.muted" fontWeight="semibold">
            To ({getMonthLabel(toMonth)} {YEAR})
          </Text>
          <Text mt="1" fontSize="lg" fontWeight="semibold">
            {formatCurrency(toValue)}
          </Text>
        </Box>
      </Flex>
    </Box>
  );
};

const ProfitComparisonPage = () => {
  const currentMonth = useMemo(() => new Date().getMonth() + 1, []);
  const [fromMonth, setFromMonth] = useState<number>(Math.max(1, currentMonth - 1));
  const [toMonth, setToMonth] = useState<number>(currentMonth);

  const { data, isLoading, isError, error } = useGetProfitComparison({
    fromYear: YEAR,
    fromMonth,
    toYear: YEAR,
    toMonth,
  });

  const fromSales = data?.from.totals.sales ?? 0;
  const fromExpenses = data?.from.totals.expenses ?? 0;
  const toSales = data?.to.totals.sales ?? 0;
  const toExpenses = data?.to.totals.expenses ?? 0;

  const fromProfit = fromSales - fromExpenses;
  const toProfit = toSales - toExpenses;

  return (
    <Box minH="100dvh" w="full" p="4">
      <Flex pt="6" pb="4" justify="space-between" align="start" gap="4" flexWrap="wrap">
        <Stack gap="1">
          <Heading fontSize="2xl">Profit Comparison</Heading>
          <Text color="fg.muted" fontSize="sm">
            Compare Profit, Expenses, and Sales between two months.
          </Text>
        </Stack>

        <Flex gap="3" flexWrap="wrap" justify="flex-end">
          <Box>
            <Text fontSize="xs" color="fg.muted" fontWeight="semibold" mb="1">
              From Month
            </Text>
            <select
              value={fromMonth}
              onChange={(e) => setFromMonth(Number(e.target.value))}
              style={{
                border: '0.5px solid gray',
                padding: '6px',
                borderRadius: '6px',
                minWidth: '220px',
              }}
              aria-label="Select from month"
            >
              {MONTH_OPTIONS.map((m) => (
                <option key={m.month} value={m.month}>
                  {m.label} {YEAR}
                </option>
              ))}
            </select>
          </Box>

          <Box>
            <Text fontSize="xs" color="fg.muted" fontWeight="semibold" mb="1">
              To Month
            </Text>
            <select
              value={toMonth}
              onChange={(e) => setToMonth(Number(e.target.value))}
              style={{
                border: '0.5px solid gray',
                padding: '6px',
                borderRadius: '6px',
                minWidth: '220px',
              }}
              aria-label="Select to month"
            >
              {MONTH_OPTIONS.map((m) => (
                <option key={m.month} value={m.month}>
                  {m.label} {YEAR}
                </option>
              ))}
            </select>
          </Box>
        </Flex>
      </Flex>

      {isError && (
        <Text fontSize="sm" mb="3" color="fg.error">
          Failed to load comparison{error?.message ? `: ${error.message}` : '.'}
        </Text>
      )}

      <SimpleGrid columns={{ base: 1, lg: 3 }} gap="4">
        {(isLoading ? [0, 1, 2] : ['profit', 'expenses', 'sales']).map((key) => (
          <Skeleton key={String(key)} loading={isLoading} height="170px" rounded="md">
            {!isLoading && data ? (
              key === 'profit' ? (
                <MetricComparisonCard
                  label="Profit"
                  fromMonth={fromMonth}
                  toMonth={toMonth}
                  fromValue={fromProfit}
                  toValue={toProfit}
                />
              ) : key === 'expenses' ? (
                <MetricComparisonCard
                  label="Expenses"
                  fromMonth={fromMonth}
                  toMonth={toMonth}
                  fromValue={fromExpenses}
                  toValue={toExpenses}
                />
              ) : (
                <MetricComparisonCard
                  label="Sales"
                  fromMonth={fromMonth}
                  toMonth={toMonth}
                  fromValue={fromSales}
                  toValue={toSales}
                />
              )
            ) : (
              <Box borderWidth="1px" p="4" rounded="md" bg="bg.panel" height="100%" />
            )}
          </Skeleton>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default ProfitComparisonPage;

