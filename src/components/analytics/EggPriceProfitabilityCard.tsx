import { Box, Field, Flex, Heading, Input, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { useMemo, useState } from 'react';
import Card from '../common/Card';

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
    <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4" alignItems="start">
      <Card>
        <Heading as="h2" size="md" mb="4">
          Your numbers
        </Heading>
        <SimpleGrid columns={{ base: 1, sm: 2 }} gap="4" alignItems="end">
          <Field.Root>
            <Field.Label>Feed Expenses (₱)</Field.Label>
            <Input
              rounded="lg"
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
              rounded="lg"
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
              rounded="lg"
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
              rounded="lg"
              type="number"
              min={0}
              value={avgDailyProduction}
              onChange={(e) => setAvgDailyProduction(e.target.value)}
              placeholder="e.g. 120"
            />
          </Field.Root>
        </SimpleGrid>
      </Card>

      <Card>
        <Heading as="h2" size="md" mb="4">
          Estimate
        </Heading>
        <Box p="4" rounded="xl" bg={profitBg}>
          <Text fontSize="sm" fontWeight="medium" color={profitColor}>
            Estimated Profit ({profitLabel})
          </Text>
          <Text fontSize="3xl" fontWeight="semibold" letterSpacing="tight" color={profitColor}>
            {formatCurrency(calc.profit)}
          </Text>
          <Text fontSize="xs" color="fg.muted">
            Revenue − feed expenses (for {Math.round(calc.days)} day{Math.round(calc.days) === 1 ? '' : 's'})
          </Text>
        </Box>
        <Stack gap="3" mt="4" fontSize="sm">
          <Flex justify="space-between" gap="4">
            <Text color="fg.muted">Estimated Revenue</Text>
            <Text fontWeight="semibold">{formatCurrency(calc.revenue)}</Text>
          </Flex>
          <Flex justify="space-between" gap="4">
            <Text color="fg.muted">Feed Expenses</Text>
            <Text fontWeight="semibold">{formatCurrency(calc.feed)}</Text>
          </Flex>
        </Stack>
      </Card>
    </SimpleGrid>
  );
};

export default EggPriceProfitabilityCard;
