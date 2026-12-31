import { Box, Heading, Stack, Text } from '@chakra-ui/react';
import EggPriceProfitabilityCard from './EggPriceProfitabilityCard';

const EggPriceProfitabilityPage = () => {
  return (
    <Box minH="100dvh" w="full" p="4">
      <Box pt="6" pb="4">
        <Stack gap="1">
          <Heading fontSize="2xl">Egg Price Profitability</Heading>
          <Text color="fg.muted" fontSize="sm">
            Estimate profit based on feed cost, duration, selling price, and average daily production.
          </Text>
        </Stack>
      </Box>

      <EggPriceProfitabilityCard />
    </Box>
  );
};

export default EggPriceProfitabilityPage;

