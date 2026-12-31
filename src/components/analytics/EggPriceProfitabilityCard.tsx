import { Box, Field, Flex, Heading, Input, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { useMemo, useState } from 'react';

type NumberInputState = string;

const toNumber = (value: NumberInputState): number => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

const formatCurrency = (value: number) => `₱${Math.round(value).toLocaleString()}`;

const EggPriceProfitabilityCard = () => {
  // UI-only: local state inputs (swap with persistence/API later if desired).
  const [feedExpenses, setFeedExpenses] = useState<NumberInputState>('3500');
  const [daysLast, setDaysLast] = useState<NumberInputState>('14');
  const [avgEggPrice, setAvgEggPrice] = useState<NumberInputState>('8');
  const [avgDailyProduction, setAvgDailyProduction] = useState<NumberInputState>('120');

  const calc = useMemo(() => {
    const feed = Math.max(0, toNumber(feedExpenses));
    const days = Math.max(0, toNumber(daysLast));
    const price = Math.max(0, toNumber(avgEggPrice));
    const daily = Math.max(0, toNumber(avgDailyProduction));

    const revenue = price * daily * days;
    const profit = revenue - feed;

    return { feed, days, price, daily, revenue, profit };
  }, [feedExpenses, daysLast, avgEggPrice, avgDailyProduction]);

  const isProfitable = calc.profit >= 0;
  const profitColor = isProfitable ? 'green.fg' : 'red.fg';
  const profitBg = isProfitable ? 'bg.success' : 'bg.error';
  const profitLabel = isProfitable ? 'Profitable' : 'Loss';

  return (
    <Box bg="bg.panel" border="1px solid" borderColor="border" rounded="xl" boxShadow="sm" p="4">
      <Stack gap="1" mb="3">
        <Heading fontSize="lg">Egg Price Profitability</Heading>
        <Text fontSize="sm" color="fg.muted">
          Estimate profit based on feed cost, duration, selling price, and average daily production.
        </Text>
      </Stack>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap="3">
        <Field.Root>
          <Field.Label>Feed Expenses (₱)</Field.Label>
          <Input
            type="number"
            min={0}
            value={feedExpenses}
            onChange={(e) => setFeedExpenses(e.target.value)}
            placeholder="e.g. 3500"
          />
        </Field.Root>

        <Field.Root>
          <Field.Label>Days Feeds Will Last</Field.Label>
          <Input
            type="number"
            min={0}
            value={daysLast}
            onChange={(e) => setDaysLast(e.target.value)}
            placeholder="e.g. 14"
          />
        </Field.Root>

        <Field.Root>
          <Field.Label>Average Egg Selling Price (₱/egg)</Field.Label>
          <Input
            type="number"
            min={0}
            step="0.01"
            value={avgEggPrice}
            onChange={(e) => setAvgEggPrice(e.target.value)}
            placeholder="e.g. 8"
          />
        </Field.Root>

        <Field.Root>
          <Field.Label>Average Daily Egg Production (eggs/day)</Field.Label>
          <Input
            type="number"
            min={0}
            value={avgDailyProduction}
            onChange={(e) => setAvgDailyProduction(e.target.value)}
            placeholder="e.g. 120"
          />
        </Field.Root>
      </SimpleGrid>

      <Box mt="4" pt="3" borderTop="1px solid" borderColor="border.muted">
        <Stack gap="2">
          <Flex justify="space-between" align="center" gap="4">
            <Text fontSize="sm" color="fg.muted">
              Estimated Revenue
            </Text>
            <Text fontSize="sm" fontWeight="semibold">
              {formatCurrency(calc.revenue)}
            </Text>
          </Flex>

          <Flex justify="space-between" align="center" gap="4">
            <Text fontSize="sm" color="fg.muted">
              Feed Expenses
            </Text>
            <Text fontSize="sm" fontWeight="semibold">
              {formatCurrency(calc.feed)}
            </Text>
          </Flex>

          <Flex
            justify="space-between"
            align="center"
            gap="4"
            px="2.5"
            py="2"
            rounded="md"
            bg={profitBg}
          >
            <Stack gap="0">
              <Text fontSize="sm" fontWeight="semibold" color={profitColor}>
                Estimated Profit ({profitLabel})
              </Text>
              <Text fontSize="xs" color="fg.muted">
                Revenue − feed expenses (for {Math.round(calc.days)} day{Math.round(calc.days) === 1 ? '' : 's'})
              </Text>
            </Stack>

            <Text fontSize="sm" fontWeight="bold" color={profitColor} whiteSpace="nowrap">
              {formatCurrency(calc.profit)}
            </Text>
          </Flex>
        </Stack>
      </Box>
    </Box>
  );
};

export default EggPriceProfitabilityCard;

