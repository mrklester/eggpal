import { Box, Flex, Heading, SimpleGrid, Skeleton, Stack, Text } from '@chakra-ui/react';
import { useMemo } from 'react';
import { useGetEggProductionStats } from '../../hooks/Dashboard';
import Card from '../common/Card';

type EggSize = 'small' | 'medium' | 'large' | 'xlarge';

const EGG_SIZES: EggSize[] = ['small', 'medium', 'large', 'xlarge'];

const toTitleCase = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

export type EggProductionCardProps = {
  year: number;
  /** Month number 1-12 */
  month: number;
};

const EggProductionCard = ({ year, month }: EggProductionCardProps) => {
  const { data, isLoading, isError } = useGetEggProductionStats({ year, month });

  const statsBySize = useMemo(() => {
    const map = new Map<string, { peak: number; average: number; lowest: number }>();
    (data ?? []).forEach((s) => {
      map.set(s.size, { peak: s.peak, average: s.average, lowest: s.lowest });
    });
    return map;
  }, [data]);

  const monthLabel = new Date(year, month - 1, 1).toLocaleString(undefined, { month: 'long' });

  return (
    <Box>
      <Flex justify="space-between" align="center" mb="3" flexWrap="wrap" gap="2">
        <Heading as="h2" size="md">
          Egg Production Stats
        </Heading>
        <Text fontSize="sm" color={isError ? 'fg.error' : 'fg.muted'}>
          {isError ? 'Error' : `${monthLabel} ${year}`}
        </Text>
      </Flex>

      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap="4">
        {EGG_SIZES.map((size) => {
          const stats = statsBySize.get(size) ?? { peak: 0, average: 0, lowest: 0 };
          const rows = [
            { label: 'Peak', value: stats.peak },
            { label: 'Average', value: Number.isFinite(stats.average) ? stats.average.toFixed(2) : '0.00' },
            { label: 'Lowest', value: stats.lowest },
          ];

          return (
            <Skeleton key={size} loading={isLoading} rounded="2xl">
              <Card>
                <Heading as="h3" size="sm" mb="3">
                  {toTitleCase(size)}
                </Heading>
                <Stack gap="2">
                  {rows.map(({ label, value }) => (
                    <Flex key={label} justify="space-between" align="center" fontSize="sm">
                      <Text color="fg.muted">{label}</Text>
                      <Text fontWeight="semibold">{value}</Text>
                    </Flex>
                  ))}
                </Stack>
              </Card>
            </Skeleton>
          );
        })}
      </SimpleGrid>
    </Box>
  );
};

export default EggProductionCard;
