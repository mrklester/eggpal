import { FiTrendingUp } from 'react-icons/fi';
import { useGetSales } from '../../hooks/Dashboard';
import MoneyStatCard from '../common/MoneyStatCard';

export type SalesCardProps = {
  year: number;
  /** Month number 1-12 */
  month: number;
};

const SalesCard = ({ year, month }: SalesCardProps) => {
  const { data, isLoading, isError } = useGetSales({ year, month });

  return (
    <MoneyStatCard
      label="Sales"
      icon={FiTrendingUp}
      value={data}
      isLoading={isLoading}
      isError={isError}
      to="/admin/log-history/sales"
    />
  );
};

export default SalesCard;
