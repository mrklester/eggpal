import type { ElementType } from 'react';
import { HStack, Icon, Skeleton, Stack, Text } from '@chakra-ui/react';
import { FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Card from './Card';
import IconBadge from './IconBadge';

type MoneyStatCardProps = {
  label: string;
  icon: ElementType;
  value?: number;
  isLoading: boolean;
  isError: boolean;
  /** Shows the amount in red. */
  isNegative?: boolean;
  /** Page to open when the card is clicked. Leave out for a card that isn't clickable. */
  to?: string;
};

const MoneyStatCard = ({ label, icon, value, isLoading, isError, isNegative, to }: MoneyStatCardProps) => {
  const content = (
    <HStack gap="4">
      <IconBadge icon={icon} />
      <Stack gap="0.5" flex="1" minW={0}>
        <Text fontSize="sm" color="fg.muted">
          {label}
        </Text>
        <Skeleton loading={isLoading} minH="8" rounded="md">
          <Text
            fontSize="2xl"
            lineHeight="2rem"
            fontWeight="semibold"
            letterSpacing="tight"
            color={isError || isNegative ? 'fg.error' : undefined}
          >
            {isError ? 'Error' : `₱${(value ?? 0).toLocaleString()}`}
          </Text>
        </Skeleton>
      </Stack>
      {to ? <Icon as={FiChevronRight} color="fg.muted" /> : null}
    </HStack>
  );

  if (!to) return <Card>{content}</Card>;

  return (
    <Card
      asChild
      transition="border-color 0.15s, box-shadow 0.15s"
      _hover={{ borderColor: 'brand.border', boxShadow: 'sm' }}
      focusVisibleRing="outside"
    >
      <Link to={to}>{content}</Link>
    </Card>
  );
};

export default MoneyStatCard;
