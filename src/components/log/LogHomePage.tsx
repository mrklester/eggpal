import { Stack } from '@chakra-ui/react';
import { LuEggOff } from 'react-icons/lu';
import { FiDollarSign, FiPackage, FiTrendingUp } from 'react-icons/fi';
import NavCard from '../common/NavCard';
import PageHeader from '../common/PageHeader';
import EssLayout from '../layouts/EssLayout';

const LogHomePage = () => (
  <EssLayout>
    <PageHeader title="Logs" description="Choose what you want to record today." />
    <Stack gap="3">
      <NavCard title="Log Harvest" description="Record the number of eggs harvested by size." icon={FiPackage} to="/log-harvest" />
      <NavCard title="Log Sales" description="Record egg sales amount and size." icon={FiTrendingUp} to="/log-sales" />
      <NavCard title="Log Expenses" description="Track feeds, transportation, and other costs." icon={FiDollarSign} to="/log-expenses" />
      <NavCard title="Log Broken or Used Eggs" description="Record eggs that broke, were eaten, or given away." icon={LuEggOff} to="/log-egg-loss" />
    </Stack>
  </EssLayout>
);

export default LogHomePage;
