import { SimpleGrid, Stack } from '@chakra-ui/react';
import { useState } from 'react';
import { getCurrentMonth } from '../../utils/month';
import MonthSelect from '../common/MonthSelect';
import PageHeader from '../common/PageHeader';
import EggProductionChart from './EggProductionChart';
import EggProductionTrendCard from './EggProductionTrendCard';
import EggsLeftCard from './EggsLeftCard';
import ExpensesCard from './ExpensesCard';
import FirstEggCard from './FirstEggCard';
import ProfitCard from './ProfitCard';
import SalesCard from './SalesCard';
import TodayHarvestCard from './TodayHarvestCard';

const DashboardPage = () => {
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth);

  return (
    <Stack gap="6">
      <PageHeader title="Dashboard" description="Your farm's money and egg production for the month.">
        <MonthSelect value={selectedMonth} onChange={setSelectedMonth} ariaLabel="Select month" />
      </PageHeader>

      <TodayHarvestCard />

      <SimpleGrid columns={{ base: 1, lg: 3 }} gap="4">
        <ProfitCard {...selectedMonth} />
        <ExpensesCard {...selectedMonth} />
        <SalesCard {...selectedMonth} />
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4">
        <FirstEggCard />
        <EggsLeftCard />
      </SimpleGrid>

      <EggProductionChart {...selectedMonth} />
      <EggProductionTrendCard />
    </Stack>
  );
};

export default DashboardPage;
