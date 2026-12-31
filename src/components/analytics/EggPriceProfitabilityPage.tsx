import { Stack } from '@chakra-ui/react';
import PageHeader from '../common/PageHeader';
import EggPriceProfitabilityCard from './EggPriceProfitabilityCard';

const EggPriceProfitabilityPage = () => (
  <Stack gap="6">
    <PageHeader
      title="Egg Price Profitability"
      description="Estimate profit based on feed cost, duration, selling price, and average daily production."
      backTo="/admin/analytics"
      backLabel="Back to analytics"
    />
    <EggPriceProfitabilityCard />
  </Stack>
);

export default EggPriceProfitabilityPage;
