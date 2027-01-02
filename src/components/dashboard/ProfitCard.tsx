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

  const profit = data ?? 0;
  const isLoss = profit < 0;

  return (
    <MoneyStatCard
      label={isLoss ? 'Loss' : 'Profit'}
      icon={FiDollarSign}
      value={Math.abs(profit)}
      isLoading={isLoading}
      isError={isError}
      isNegative={isLoss}
    />
  );
};

export default ProfitCard;
