import { SimpleGrid, Stack, Table, Text } from '@chakra-ui/react';
import type { AnalyticsEggInventoryLeftResponse } from '../../entity/response/AnalyticsEggInventoryLeftResponse';
import { EGGS_PER_TRAY, getEggSizeLabel } from '../../utils/eggSize';
import Card from '../common/Card';

const formatEggsLeft = (eggsLeft: number) => {
  // If negative (more sold or used than harvested), keep it simple and show as pieces.
  if (eggsLeft < EGGS_PER_TRAY) return `${eggsLeft.toLocaleString()} pieces`;

  const trays = Math.floor(eggsLeft / EGGS_PER_TRAY);
  const pieces = eggsLeft % EGGS_PER_TRAY;
  return `${trays.toLocaleString()} trays and ${pieces.toLocaleString()} pieces`;
};

const EggInventoryLeft = ({ inventory }: { inventory: AnalyticsEggInventoryLeftResponse }) => {
  const { totalEggsHarvested, totalEggsSold, totalEggsLost, eggsLeft, salesWithoutEggCount, sizes } = inventory;

  return (
    <Stack gap="4">
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap="4">
        <Card bg="brand.subtle" borderColor="brand.muted">
          <Text fontSize="sm" color="brand.fg">
            Eggs Left
          </Text>
          <Text mt="1" fontSize="xl" fontWeight="semibold" letterSpacing="tight">
            {formatEggsLeft(eggsLeft)}
          </Text>
        </Card>
        {[
          { label: 'Total Eggs Harvested', value: totalEggsHarvested },
          { label: 'Total Eggs Sold', value: totalEggsSold },
          { label: 'Broken or Used', value: totalEggsLost },
        ].map(({ label, value }) => (
          <Card key={label}>
            <Text fontSize="sm" color="fg.muted">
              {label}
            </Text>
            <Text mt="1" fontSize="xl" fontWeight="semibold" letterSpacing="tight">
              {value.toLocaleString()}
            </Text>
          </Card>
        ))}
      </SimpleGrid>

      {salesWithoutEggCount > 0 ? (
        <Text fontSize="sm" color="orange.fg">
          {salesWithoutEggCount} {salesWithoutEggCount === 1 ? 'sale has' : 'sales have'} no egg count, so the real number of
          eggs left is probably lower.
        </Text>
      ) : null}

      <Card p="0" overflow="hidden">
        <Table.ScrollArea>
          <Table.Root size={{ base: 'sm', md: 'md' }}>
            <Table.Header>
              <Table.Row bg="bg.subtle">
                <Table.ColumnHeader color="fg.muted">Egg Size</Table.ColumnHeader>
                {['Harvested', 'Sold', 'Broken/Used', 'Left'].map((header) => (
                  <Table.ColumnHeader key={header} color="fg.muted" textAlign="end">
                    {header}
                  </Table.ColumnHeader>
                ))}
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {sizes.map(({ size, harvested, sold, lost, left }) => (
                <Table.Row key={size} bg="transparent" fontVariantNumeric="tabular-nums">
                  <Table.Cell>{getEggSizeLabel(size)}</Table.Cell>
                  <Table.Cell textAlign="end">{harvested.toLocaleString()}</Table.Cell>
                  <Table.Cell textAlign="end">{sold.toLocaleString()}</Table.Cell>
                  <Table.Cell textAlign="end">{lost.toLocaleString()}</Table.Cell>
                  <Table.Cell textAlign="end" fontWeight="semibold" color={left < 0 ? 'fg.error' : undefined}>
                    {left.toLocaleString()}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Table.ScrollArea>
      </Card>
    </Stack>
  );
};

export default EggInventoryLeft;
