import { SimpleGrid, Stack } from '@chakra-ui/react';
import { LuCalculator, LuChartColumn, LuEgg, LuScale, LuTrendingUp } from 'react-icons/lu';
import NavCard from '../common/NavCard';
import PageHeader from '../common/PageHeader';

const AnalyticsHomePage = () => (
  <Stack gap="6">
    <PageHeader title="Analytics" description="Compare performance across months and spot trends." />
    <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4">
      <NavCard
        title="Egg Production Trend"
        description="See if each egg size is going up or down over 6 or 12 months."
        icon={LuTrendingUp}
        to="/admin/analytics/egg-production-trend"
      />
      <NavCard
        title="Egg Price Profitability"
        description="Calculate if your egg prices cover the feed, using your own numbers."
        icon={LuCalculator}
        to="/admin/analytics/egg-price-profitability"
      />
      <NavCard
        title="Egg Inventory Left"
        description="See how many eggs of each size are left to sell."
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
