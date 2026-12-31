import type { ElementType } from 'react';
import { Flex, Heading, Icon, Stack, Text } from '@chakra-ui/react';
import { FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import IconBadge from './IconBadge';

type NavCardProps = {
  title: string;
  description: string;
  icon: ElementType;
  to: string;
};

const NavCard = ({ title, description, icon, to }: NavCardProps) => (
  <Flex
    asChild
    align="center"
    gap="4"
    p="5"
    rounded="2xl"
    bg="bg.panel"
    borderWidth="1px"
    borderColor="border"
    transition="border-color 0.15s, box-shadow 0.15s"
    _hover={{ borderColor: 'brand.border', boxShadow: 'sm' }}
    focusVisibleRing="outside"
  >
    <Link to={to}>
      <IconBadge icon={icon} />
      <Stack gap="0.5" flex="1" minW={0}>
        <Heading as="h2" size="md">
          {title}
        </Heading>
        <Text fontSize="sm" color="fg.muted">
          {description}
        </Text>
      </Stack>
      <Icon as={FiChevronRight} color="fg.muted" />
    </Link>
  </Flex>
);

export default NavCard;
