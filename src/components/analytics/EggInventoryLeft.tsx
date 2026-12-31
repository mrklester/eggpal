import { SimpleGrid, Text } from '@chakra-ui/react';
import Card from '../common/Card';

export type EggInventoryLeftProps = {
  /** Sum of eggharvest.TotalQuantity (mock for now). */
  totalEggsHarvested?: number;
  /** Sum of sales.EggSalesCount (mock for now). */
  totalEggsSold?: number;
};

const EGGS_PER_TRAY = 30;

const formatNumber = (value: number) => Math.round(value).toLocaleString();

const formatEggsLeft = (eggsLeft: number) => {
  const rounded = Math.trunc(eggsLeft);

  // If negative (sold > harvested), keep it simple and show as pieces.
  if (rounded < 0) return `${formatNumber(rounded)} pieces`;

  if (rounded < EGGS_PER_TRAY) return `${formatNumber(rounded)} pieces`;

  const trays = Math.floor(rounded / EGGS_PER_TRAY);
  const pieces = rounded % EGGS_PER_TRAY;
  return `${formatNumber(trays)} trays and ${formatNumber(pieces)} pieces`;
};

const EggInventoryLeft = ({
  // UI-first: static/mock values for now (swap with API data later).
  totalEggsHarvested = 12_450,
  totalEggsSold = 8_275,
}: EggInventoryLeftProps) => {
  const eggsLeft = totalEggsHarvested - totalEggsSold;

  return (
    <SimpleGrid columns={{ base: 1, lg: 3 }} gap="4">
      <Card bg="brand.subtle" borderColor="brand.muted">
        <Text fontSize="sm" color="brand.fg">
          Eggs Left
        </Text>
        <Text mt="1" fontSize="2xl" fontWeight="semibold" letterSpacing="tight">
          {formatEggsLeft(eggsLeft)}
        </Text>
      </Card>
      {[
        { label: 'Total Eggs Harvested', value: totalEggsHarvested },
        { label: 'Total Eggs Sold', value: totalEggsSold },
      ].map(({ label, value }) => (
        <Card key={label}>
          <Text fontSize="sm" color="fg.muted">
            {label}
          </Text>
          <Text mt="1" fontSize="2xl" fontWeight="semibold" letterSpacing="tight">
            {formatNumber(value)}
          </Text>
        </Card>
      ))}
    </SimpleGrid>
  );
};

export default EggInventoryLeft;
