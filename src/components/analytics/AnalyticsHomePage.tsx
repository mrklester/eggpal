import type { ElementType } from 'react';
import { Box, Heading, HStack, Icon, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { MdOutlineCompareArrows } from 'react-icons/md';

type NavCardProps = {
  title: string;
  description: string;
  icon: ElementType;
  onClick: () => void;
};

const NavCard = ({ title, description, icon, onClick }: NavCardProps) => {
  return (
    <Box as="button" onClick={onClick} textAlign="left" w="full" p="4" rounded="xl" bg="bg.panel" border="1px solid" borderColor="border" boxShadow="sm" _hover={{ boxShadow: 'md', borderColor: 'border.emphasized' }}>
      <HStack gap="3" align="start">
        <Box flexShrink={0} w="10" h="10" rounded="lg" bg="bg.muted" display="flex" alignItems="center" justifyContent="center">
          <Icon as={icon} boxSize="5" color="fg.muted" />
        </Box>
        <Stack gap="1" flex="1" minW={0}>
          <Heading fontSize="lg">{title}</Heading>
          <Text fontSize="sm" color="fg.muted">
            {description}
          </Text>
        </Stack>
      </HStack>
    </Box>
  );
};

const AnalyticsHomePage = () => {
  const navigate = useNavigate();

  return (
    <Box minH="100dvh" w="full" p="4">
      <Box pt="6" pb="4">
        <Stack gap="1">
          <Heading fontSize="2xl">Analytics</Heading>
          <Text color="fg.muted" fontSize="sm">
            Compare performance across months and spot trends.
          </Text>
        </Stack>
      </Box>

      <SimpleGrid columns={{ base: 1, sm: 2 }} gap="4">
        <NavCard
          title="Egg Price Profitability"
          description="Estimate profit based on feed cost, duration, selling price, and daily production."
          icon={MdOutlineCompareArrows}
          onClick={() => navigate('/admin/analytics/egg-price-profitability')}
        />
        <NavCard title="Egg Inventory Left" description="See total harvested, sold, and remaining eggs." icon={MdOutlineCompareArrows} onClick={() => navigate('/admin/analytics/egg-inventory-left')} />
        <NavCard title="Profit Comparison" description="Compare Profit, Expenses, and Sales between two months." icon={MdOutlineCompareArrows} onClick={() => navigate('/admin/analytics/profit')} />
        <NavCard title="Egg Production Comparison" description="Compare Peak, Lowest, Average, and Total production by size between two months." icon={MdOutlineCompareArrows} onClick={() => navigate('/admin/analytics/egg-production')} />
      </SimpleGrid>
    </Box>
  );
};

export default AnalyticsHomePage;
