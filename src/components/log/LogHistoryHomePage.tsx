import { SimpleGrid, Stack } from '@chakra-ui/react';
import { LuEggOff } from 'react-icons/lu';
import { FiDollarSign, FiPackage, FiTrendingUp } from 'react-icons/fi';
import NavCard from '../common/NavCard';
import PageHeader from '../common/PageHeader';

const LogHistoryHomePage = () => (
  <Stack gap="6">
    <PageHeader title="Log History" description="View recent entries with search and pagination." />
    <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4">
      <NavCard title="Harvest History" description="Recent harvest entries by day." icon={FiPackage} to="/admin/log-history/harvest" />
      <NavCard title="Sales History" description="Recent sales entries by size and amount." icon={FiTrendingUp} to="/admin/log-history/sales" />
      <NavCard title="Expenses History" description="Recent expense entries by category." icon={FiDollarSign} to="/admin/log-history/expenses" />
      <NavCard title="Broken or Used Eggs History" description="Eggs that broke, were eaten, or given away." icon={LuEggOff} to="/admin/log-history/egg-loss" />
    </SimpleGrid>
  </Stack>
);

export default LogHistoryHomePage;
