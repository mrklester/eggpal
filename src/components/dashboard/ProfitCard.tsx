import { FiDollarSign } from 'react-icons/fi';
import { useGetProfit } from '../../hooks/Dashboard';
import MoneyStatCard from '../common/MoneyStatCard';

export type ProfitCardProps = {
  year: number;
  /** Month number 1-12 */
  month: number;
};

const ProfitCard = ({ year, month }: ProfitCardProps) => {
  const { data, isLoading, isError } = useGetProfit({ year, month });

  return <MoneyStatCard label="Profit" icon={FiDollarSign} value={data} isLoading={isLoading} isError={isError} />;
};

export default ProfitCard;
