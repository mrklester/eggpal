import { Flex, Heading, SimpleGrid, Text } from '@chakra-ui/react';
import { formatYearMonth, type YearMonth } from '../../utils/month';
import Card from './Card';
import ChangeBadge from './ChangeBadge';

type ComparisonCardProps = {
  label: string;
  fromMonth: YearMonth;
  toMonth: YearMonth;
  fromValue: number;
  toValue: number;
  formatValue: (value: number) => string;
};

const ComparisonCard = ({ label, fromMonth, toMonth, fromValue, toValue, formatValue }: ComparisonCardProps) => {
  return (
    <Card>
      <Flex justify="space-between" align="center" gap="2" flexWrap="wrap">
        <Heading as="h3" size="sm">
          {label}
        </Heading>
        <ChangeBadge fromValue={fromValue} toValue={toValue} formatValue={formatValue} />
      </Flex>

      <SimpleGrid columns={2} gap="4" mt="4">
        {[
          { month: fromMonth, value: fromValue },
          { month: toMonth, value: toValue },
        ].map(({ month, value }, index) => (
          <div key={index}>
            <Text fontSize="xs" color="fg.muted">
              {formatYearMonth(month)}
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
