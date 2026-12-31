import { Box, Heading, Skeleton, Stack, Text } from '@chakra-ui/react';
import { useGetEggInventoryLeft } from '../../hooks/Analytics';
import EggInventoryLeft from './EggInventoryLeft';

const EggInventoryLeftPage = () => {
  const { data, isLoading, isError, error } = useGetEggInventoryLeft();

  // UI-first fallback until backend endpoint is implemented.
  const totalEggsHarvested = data?.totalEggsHarvested ?? 12_450;
  const totalEggsSold = data?.totalEggsSold ?? 8_275;

  return (
    <Box minH="100dvh" w="full" p="4">
      <Box pt="6" pb="4">
        <Stack gap="1">
          <Heading fontSize="2xl">Egg Inventory Left</Heading>
          <Text color="fg.muted" fontSize="sm">
            Shows total eggs harvested, total eggs sold, and remaining inventory
          </Text>
        </Stack>
      </Box>

      {isError ? (
        <Text fontSize="sm" mb="3" color="fg.error">
          Failed to load inventory{error?.message ? `: ${error.message}` : '.'}
        </Text>
      ) : null}

      <Skeleton loading={isLoading} rounded="xl">
        <EggInventoryLeft totalEggsHarvested={totalEggsHarvested} totalEggsSold={totalEggsSold} />
      </Skeleton>
    </Box>
  );
};

export default EggInventoryLeftPage;
