import { FiShoppingCart } from 'react-icons/fi';
import { useGetExpenses } from '../../hooks/Dashboard';
import MoneyStatCard from '../common/MoneyStatCard';

export type ExpensesCardProps = {
  year: number;
  /** Month number 1-12 */
  month: number;
};

const ExpensesCard = ({ year, month }: ExpensesCardProps) => {
  const { data, isLoading, isError } = useGetExpenses({ year, month });

  return (
    <MoneyStatCard
      label="Expenses"
      icon={FiShoppingCart}
      value={data}
      isLoading={isLoading}
      isError={isError}
      to="/admin/log-history/expenses"
    />
  );
};

export default ExpensesCard;
