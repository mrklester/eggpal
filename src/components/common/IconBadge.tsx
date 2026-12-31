import type { ElementType } from 'react';
import { Center, Icon } from '@chakra-ui/react';

const IconBadge = ({ icon }: { icon: ElementType }) => (
  <Center flexShrink={0} boxSize="10" rounded="xl" bg="brand.subtle" color="brand.fg">
    <Icon as={icon} boxSize="5" />
  </Center>
);

export default IconBadge;
