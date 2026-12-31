import { Skeleton, Stack, Text } from '@chakra-ui/react';
import { useGetEggInventoryLeft } from '../../hooks/Analytics';
import PageHeader from '../common/PageHeader';
import EggInventoryLeft from './EggInventoryLeft';

const EggInventoryLeftPage = () => {
  const { data, isLoading, isError, error } = useGetEggInventoryLeft();

  // UI-first fallback until backend endpoint is implemented.
  const totalEggsHarvested = data?.totalEggsHarvested ?? 12_450;
  const totalEggsSold = data?.totalEggsSold ?? 8_275;

  return (
    <Stack gap="6">
      <PageHeader
        title="Egg Inventory Left"
        description="Total eggs harvested, total eggs sold, and what remains."
        backTo="/admin/analytics"
        backLabel="Back to analytics"
      />

      {isError ? (
        <Text fontSize="sm" color="fg.error">
          Failed to load inventory{error?.message ? `: ${error.message}` : '.'}
        </Text>
      ) : null}

      <Skeleton loading={isLoading} rounded="2xl">
        <EggInventoryLeft totalEggsHarvested={totalEggsHarvested} totalEggsSold={totalEggsSold} />
      </Skeleton>
    </Stack>
  );
};

export default EggInventoryLeftPage;
