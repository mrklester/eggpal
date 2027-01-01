import { Badge } from '@chakra-ui/react';
import { FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi';

type ChangeBadgeProps = {
  fromValue: number;
  toValue: number;
  formatValue: (value: number) => string;
};

/** Shows how much a value went up or down, for example "↗ +5/day (+4.5%)". */
const ChangeBadge = ({ fromValue, toValue, formatValue }: ChangeBadgeProps) => {
  const delta = toValue - fromValue;
  const percent = fromValue === 0 ? null : (delta / Math.abs(fromValue)) * 100;
  const sign = delta > 0 ? '+' : '';
  const percentText = percent === null ? 'N/A' : `${sign}${percent.toFixed(1)}%`;
  const changeText = delta === 0 ? 'No change' : `${sign}${formatValue(delta)} (${percentText})`;

  return (
    <Badge
      size="md"
      rounded="full"
      bg={delta > 0 ? 'bg.success' : delta < 0 ? 'bg.error' : 'bg.muted'}
      color={delta > 0 ? 'green.fg' : delta < 0 ? 'red.fg' : 'fg.muted'}
    >
      {delta > 0 ? <FiArrowUpRight /> : delta < 0 ? <FiArrowDownRight /> : null}
      {changeText}
    </Badge>
  );
};

export default ChangeBadge;
