import { Button, Flex, HStack, Skeleton, Stack, Text } from '@chakra-ui/react';
import { LuCalendarCheck } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import { useGetEggProductionMonth } from '../../hooks/Dashboard';
import { getToday } from '../../utils/date';
import { getCurrentMonth } from '../../utils/month';
import Card from '../common/Card';
import IconBadge from '../common/IconBadge';

/** Reminds the user to log today's harvest. Always about today, whatever month is picked on the dashboard. */
const TodayHarvestCard = () => {
  const { data, isLoading } = useGetEggProductionMonth(getCurrentMonth());

  const renderContent = () => {
    if (isLoading) return <Skeleton height="8" maxW="xs" rounded="md" />;
    if (!data) return <Text color="fg.error">Failed to load today's harvest.</Text>;

    // Days without a harvest log are not in the response.
    const totals = data.days.find(({ date }) => date === getToday())?.totals;
    const eggs = totals ? totals.small + totals.medium + totals.large + totals.xlarge : 0;

    return (
      <Flex justify="space-between" align="center" gap="3" flexWrap="wrap">
        <Text fontSize="2xl" lineHeight="2rem" fontWeight="semibold" letterSpacing="tight">
          {totals ? `${eggs.toLocaleString()} ${eggs === 1 ? 'egg' : 'eggs'} collected today` : 'No eggs logged today'}
        </Text>
        {totals ? null : (
          <Button asChild rounded="lg">
            <Link to="/log-harvest">Log Harvest</Link>
          </Button>
        )}
      </Flex>
    );
  };

  return (
    <Card>
      <HStack gap="4">
        <IconBadge icon={LuCalendarCheck} />
        <Stack flex="1" minW={0}>
          {renderContent()}
        </Stack>
      </HStack>
    </Card>
  );
};

export default TodayHarvestCard;
