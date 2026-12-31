import type { ElementType } from 'react';
import { HStack, Skeleton, Stack, Text } from '@chakra-ui/react';
import Card from './Card';
import IconBadge from './IconBadge';

type MoneyStatCardProps = {
  label: string;
  icon: ElementType;
  value?: number;
  isLoading: boolean;
  isError: boolean;
};

const MoneyStatCard = ({ label, icon, value, isLoading, isError }: MoneyStatCardProps) => (
  <Card>
    <HStack gap="4">
      <IconBadge icon={icon} />
      <Stack gap="0.5" flex="1" minW={0}>
        <Text fontSize="sm" color="fg.muted">
          {label}
        </Text>
        <Skeleton loading={isLoading} minH="8" rounded="md">
          <Text fontSize="2xl" lineHeight="2rem" fontWeight="semibold" letterSpacing="tight" color={isError ? 'fg.error' : undefined}>
            {isError ? 'Error' : `₱${(value ?? 0).toLocaleString()}`}
          </Text>
        </Skeleton>
      </Stack>
    </HStack>
  </Card>
);

export default MoneyStatCard;
