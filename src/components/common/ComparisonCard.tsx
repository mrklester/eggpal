import { Badge, Flex, Heading, SimpleGrid, Text } from '@chakra-ui/react';
import { FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi';
import { getMonthLabel } from '../../utils/month';
import Card from './Card';

type ComparisonCardProps = {
  label: string;
  year: number;
  fromMonth: number;
  toMonth: number;
  fromValue: number;
  toValue: number;
  formatValue: (value: number) => string;
};

const ComparisonCard = ({ label, year, fromMonth, toMonth, fromValue, toValue, formatValue }: ComparisonCardProps) => {
  const delta = toValue - fromValue;
  const percent = fromValue === 0 ? null : (delta / Math.abs(fromValue)) * 100;
  const sign = delta > 0 ? '+' : '';
  const percentText = percent === null ? 'N/A' : `${sign}${percent.toFixed(1)}%`;
  const changeText = delta === 0 ? 'No change' : `${sign}${formatValue(delta)} (${percentText})`;

  return (
    <Card>
      <Flex justify="space-between" align="center" gap="2" flexWrap="wrap">
        <Heading as="h3" size="sm">
          {label}
        </Heading>
        <Badge
          size="md"
          rounded="full"
          bg={delta > 0 ? 'bg.success' : delta < 0 ? 'bg.error' : 'bg.muted'}
          color={delta > 0 ? 'green.fg' : delta < 0 ? 'red.fg' : 'fg.muted'}
        >
          {delta > 0 ? <FiArrowUpRight /> : delta < 0 ? <FiArrowDownRight /> : null}
          {changeText}
        </Badge>
      </Flex>

      <SimpleGrid columns={2} gap="4" mt="4">
        {[
          { month: fromMonth, value: fromValue },
          { month: toMonth, value: toValue },
        ].map(({ month, value }, index) => (
          <div key={index}>
            <Text fontSize="xs" color="fg.muted">
              {getMonthLabel(month)} {year}
            </Text>
            <Text fontSize="xl" fontWeight="semibold" letterSpacing="tight" color={index === 0 ? 'fg.muted' : undefined}>
              {formatValue(value)}
            </Text>
          </div>
        ))}
      </SimpleGrid>
    </Card>
  );
};

export default ComparisonCard;
