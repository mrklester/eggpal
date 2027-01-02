import { Flex, Heading, HStack, Skeleton, Stack, Text } from '@chakra-ui/react';
import { FiPackage } from 'react-icons/fi';
import { useGetEggInventoryLeft } from '../../hooks/Analytics';
import { formatEggsLeft, getEggSizeLabel } from '../../utils/eggSize';
import Card from '../common/Card';
import IconBadge from '../common/IconBadge';

/** Counts every log since the start, so it is not tied to the month picked on the dashboard. */
const EggsLeftCard = () => {
  const { data, isLoading } = useGetEggInventoryLeft();

  const renderContent = () => {
    if (isLoading) return <Skeleton height="32" rounded="md" />;
    if (!data) return <Text color="fg.error">Failed to load the eggs left.</Text>;

    return (
      <Stack gap="2">
        {data.sizes.map(({ size, left }) => (
          <Flex key={size} justify="space-between" align="baseline" gap="3">
            <Text color="fg.muted">{getEggSizeLabel(size)}</Text>
            <Text fontSize="lg" fontWeight="semibold" textAlign="end" color={left < 0 ? 'fg.error' : undefined}>
              {formatEggsLeft(left)}
            </Text>
          </Flex>
        ))}
        {data.sizes.some(({ left }) => left < 0) ? (
          <Text fontSize="sm" color="fg.error">
            Below zero means a harvest was not logged, or a sale was logged with the wrong size or count.
          </Text>
        ) : null}
        {data.salesWithoutEggCount > 0 ? (
          <Text fontSize="sm" color="orange.fg">
            {data.salesWithoutEggCount} {data.salesWithoutEggCount === 1 ? 'sale has' : 'sales have'} no egg count, so the
            real number is probably lower.
          </Text>
        ) : null}
      </Stack>
    );
  };

  return (
    <Card>
      <HStack gap="4" align="flex-start">
        <IconBadge icon={FiPackage} />
        <Stack flex="1" minW={0} gap="3">
          <Heading as="h2" size="md" lineHeight="2.5rem">
            Eggs left to sell
          </Heading>
          {renderContent()}
        </Stack>
      </HStack>
    </Card>
  );
};

export default EggsLeftCard;
