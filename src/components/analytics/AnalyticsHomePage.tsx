import { SimpleGrid, Stack } from '@chakra-ui/react';
import { LuCalculator, LuChartColumn, LuEgg, LuScale } from 'react-icons/lu';
import NavCard from '../common/NavCard';
import PageHeader from '../common/PageHeader';

const AnalyticsHomePage = () => (
  <Stack gap="6">
    <PageHeader title="Analytics" description="Compare performance across months and spot trends." />
    <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4">
      <NavCard
        title="Egg Price Profitability"
        description="Estimate profit based on feed cost, duration, selling price, and daily production."
        icon={LuCalculator}
        to="/admin/analytics/egg-price-profitability"
      />
      <NavCard
        title="Egg Inventory Left"
        description="See total harvested, sold, and remaining eggs."
        icon={LuEgg}
        to="/admin/analytics/egg-inventory-left"
      />
      <NavCard
        title="Profit Comparison"
        description="Compare Profit, Expenses, and Sales between two months."
        icon={LuScale}
        to="/admin/analytics/profit"
      />
      <NavCard
        title="Egg Production Comparison"
        description="Compare Peak, Lowest, Average, and Total production by size between two months."
        icon={LuChartColumn}
        to="/admin/analytics/egg-production"
      />
    </SimpleGrid>
  </Stack>
);

export default AnalyticsHomePage;
