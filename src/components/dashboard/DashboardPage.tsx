import { SimpleGrid, Stack } from '@chakra-ui/react';
import { useState } from 'react';
import MonthSelect from '../common/MonthSelect';
import PageHeader from '../common/PageHeader';
import EggProductionCard from './EggProductionCard';
import EggProductionChart from './EggProductionChart';
import ExpensesCard from './ExpensesCard';
import ProfitCard from './ProfitCard';
import SalesCard from './SalesCard';

const DashboardPage = () => {
  const [selectedMonth, setSelectedMonth] = useState(() => new Date().getMonth() + 1);
  const selectedYear = 2026;

  return (
    <Stack gap="6">
      <PageHeader title="Dashboard" description="Your farm's money and egg production for the month.">
        <MonthSelect year={selectedYear} value={selectedMonth} onChange={setSelectedMonth} ariaLabel="Select month" />
      </PageHeader>

      <SimpleGrid columns={{ base: 1, lg: 3 }} gap="4">
        <ProfitCard year={selectedYear} month={selectedMonth} />
        <ExpensesCard year={selectedYear} month={selectedMonth} />
        <SalesCard year={selectedYear} month={selectedMonth} />
      </SimpleGrid>

      <EggProductionChart year={selectedYear} month={selectedMonth} />
      <EggProductionCard year={selectedYear} month={selectedMonth} />
    </Stack>
  );
};

export default DashboardPage;
