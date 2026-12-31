import { SimpleGrid, Stack } from '@chakra-ui/react';
import { useState } from 'react';
import { getCurrentMonth } from '../../utils/month';
import MonthSelect from '../common/MonthSelect';
import PageHeader from '../common/PageHeader';
import EggProductionCard from './EggProductionCard';
import EggProductionChart from './EggProductionChart';
import ExpensesCard from './ExpensesCard';
import ProfitCard from './ProfitCard';
import SalesCard from './SalesCard';

const DashboardPage = () => {
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth);

  return (
    <Stack gap="6">
      <PageHeader title="Dashboard" description="Your farm's money and egg production for the month.">
        <MonthSelect value={selectedMonth} onChange={setSelectedMonth} ariaLabel="Select month" />
      </PageHeader>

      <SimpleGrid columns={{ base: 1, lg: 3 }} gap="4">
        <ProfitCard {...selectedMonth} />
        <ExpensesCard {...selectedMonth} />
        <SalesCard {...selectedMonth} />
      </SimpleGrid>

      <EggProductionChart {...selectedMonth} />
      <EggProductionCard {...selectedMonth} />
    </Stack>
  );
};

export default DashboardPage;
