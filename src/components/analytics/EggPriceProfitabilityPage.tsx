import { Stack } from '@chakra-ui/react';
import PageHeader from '../common/PageHeader';
import EggPriceProfitabilityCard from './EggPriceProfitabilityCard';

const EggPriceProfitabilityPage = () => (
  <Stack gap="6">
    <PageHeader
      title="Egg Price Profitability"
      description="Type your own numbers to check if your egg prices cover the feed."
      backTo="/admin/analytics"
      backLabel="Back to analytics"
    />
    <EggPriceProfitabilityCard />
  </Stack>
);

export default EggPriceProfitabilityPage;
