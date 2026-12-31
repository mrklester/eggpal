import { Skeleton, Stack, Text } from '@chakra-ui/react';
import { useGetEggInventoryLeft } from '../../hooks/Analytics';
import PageHeader from '../common/PageHeader';
import EggInventoryLeft from './EggInventoryLeft';

const EggInventoryLeftPage = () => {
  const { data, isLoading, isError, error } = useGetEggInventoryLeft();

  return (
    <Stack gap="6">
      <PageHeader
        title="Egg Inventory Left"
        description="Eggs harvested, minus eggs sold, broken or used."
        backTo="/admin/analytics"
        backLabel="Back to analytics"
      />

      {isError ? (
        <Text fontSize="sm" color="fg.error">
          Failed to load inventory{error?.message ? `: ${error.message}` : '.'}
        </Text>
      ) : null}

      {isLoading ? <Skeleton height="240px" rounded="2xl" /> : null}
      {data ? <EggInventoryLeft inventory={data} /> : null}
    </Stack>
  );
};

export default EggInventoryLeftPage;
