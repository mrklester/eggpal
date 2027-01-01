import { Box, Field, Flex, Grid, Heading, Input, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { useState } from 'react';
import { EGG_SIZES } from '../../utils/eggSize';
import Card from '../common/Card';

type EggSizeKey = (typeof EGG_SIZES)[number]['key'];
type SizeInputs = Record<EggSizeKey, { price: string; daily: string }>;

const EMPTY_SIZES: SizeInputs = {
  small: { price: '', daily: '' },
  medium: { price: '', daily: '' },
  large: { price: '', daily: '' },
  xlarge: { price: '', daily: '' },
};

const isBlank = (value: string) => value.trim() === '';

/** Negative or invalid input counts as zero. */
const toNumber = (value: string) => {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(0, n) : 0;
};

const formatCurrency = (value: number) => `${value < 0 ? '-' : ''}₱${Math.abs(Math.round(value)).toLocaleString()}`;

/** A plain calculator: nothing is loaded from or saved to the logs. */
const EggPriceProfitabilityCard = () => {
  const [feedExpenses, setFeedExpenses] = useState('');
  const [daysLast, setDaysLast] = useState('');
  const [sizes, setSizes] = useState(EMPTY_SIZES);

  const updateSize = (key: EggSizeKey, field: 'price' | 'daily', value: string) =>
    setSizes((current) => ({ ...current, [key]: { ...current[key], [field]: value } }));

  const feed = toNumber(feedExpenses);
  const days = toNumber(daysLast);

  // A size with both fields blank is one the farm doesn't sell, so it is skipped.
  const usedSizes = EGG_SIZES.filter(({ key }) => !isBlank(sizes[key].price) || !isBlank(sizes[key].daily));
  const incompleteSizes = usedSizes.filter(({ key }) => isBlank(sizes[key].price) || isBlank(sizes[key].daily));
  const revenueBySize = usedSizes.map(({ key, label }) => ({
    key,
    label,
    revenue: toNumber(sizes[key].price) * toNumber(sizes[key].daily) * days,
  }));
  const revenue = revenueBySize.reduce((total, size) => total + size.revenue, 0);
  const profit = revenue - feed;

  const isReady =
    !isBlank(feedExpenses) && !isBlank(daysLast) && usedSizes.length > 0 && incompleteSizes.length === 0;
  const isProfitable = profit >= 0;
  const profitColor = isProfitable ? 'green.fg' : 'red.fg';

  return (
    <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4" alignItems="start">
      <Card>
        <Heading as="h2" size="md" mb="4">
          Your numbers
        </Heading>
        <SimpleGrid columns={2} gap="4" alignItems="end">
          <Field.Root>
            <Field.Label>Feed Expenses (₱)</Field.Label>
            <Input
              rounded="lg"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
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
              inputMode="decimal"
              min={0}
              step="any"
              value={daysLast}
              onChange={(e) => setDaysLast(e.target.value)}
              placeholder="e.g. 14"
            />
          </Field.Root>
        </SimpleGrid>

        <Grid templateColumns="auto 1fr 1fr" columnGap="4" rowGap="3" alignItems="center" mt="6">
          <Text fontSize="sm" fontWeight="medium" alignSelf="end">
            Egg size
          </Text>
          <Text fontSize="sm" fontWeight="medium" alignSelf="end">
            Average price (₱/egg)
          </Text>
          <Text fontSize="sm" fontWeight="medium" alignSelf="end">
            Average eggs per day
          </Text>
          {EGG_SIZES.map(({ key, label, color }) => (
            <Box key={key} display="contents">
              <Flex align="center" gap="2">
                <Box boxSize="2.5" rounded="full" bg={color} flexShrink={0} />
                <Text fontSize="sm">{label}</Text>
              </Flex>
              <Input
                rounded="lg"
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                aria-label={`${label} average price per egg`}
                value={sizes[key].price}
                onChange={(e) => updateSize(key, 'price', e.target.value)}
                placeholder="e.g. 8"
              />
              <Input
                rounded="lg"
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                aria-label={`${label} average eggs per day`}
                value={sizes[key].daily}
                onChange={(e) => updateSize(key, 'daily', e.target.value)}
                placeholder="e.g. 30"
              />
            </Box>
          ))}
        </Grid>
        <Text fontSize="xs" color="fg.muted" mt="3">
          Leave a size blank if you don't sell it.
        </Text>
      </Card>

      <Card>
        <Heading as="h2" size="md" mb="4">
          Estimate
        </Heading>
        {isReady ? (
          <>
            <Box p="4" rounded="xl" bg={isProfitable ? 'bg.success' : 'bg.error'}>
              <Text fontSize="sm" fontWeight="medium" color={profitColor}>
                Estimated Profit ({isProfitable ? 'Profitable' : 'Loss'})
              </Text>
              <Text fontSize="3xl" fontWeight="semibold" letterSpacing="tight" color={profitColor}>
                {formatCurrency(profit)}
              </Text>
              <Text fontSize="xs" color="fg.muted">
                Revenue − feed expenses (for {days} day{days === 1 ? '' : 's'})
              </Text>
            </Box>
            <Stack gap="3" mt="4" fontSize="sm">
              {revenueBySize.map((size) => (
                <Flex key={size.key} justify="space-between" gap="4">
                  <Text color="fg.muted">{size.label} eggs</Text>
                  <Text>{formatCurrency(size.revenue)}</Text>
                </Flex>
              ))}
              <Flex justify="space-between" gap="4" borderTopWidth="1px" pt="3">
                <Text color="fg.muted">Estimated Revenue</Text>
                <Text fontWeight="semibold">{formatCurrency(revenue)}</Text>
              </Flex>
              <Flex justify="space-between" gap="4">
                <Text color="fg.muted">Feed Expenses</Text>
                <Text fontWeight="semibold">{formatCurrency(feed)}</Text>
              </Flex>
            </Stack>
          </>
        ) : (
          <Text fontSize="sm" color="fg.muted">
            {incompleteSizes.length > 0
              ? `Fill in both the price and eggs per day for: ${incompleteSizes.map(({ label }) => label).join(', ')}.`
              : 'Fill in the feed expenses, days, and at least one egg size to see your estimate.'}
          </Text>
        )}
      </Card>
    </SimpleGrid>
  );
};

export default EggPriceProfitabilityCard;
