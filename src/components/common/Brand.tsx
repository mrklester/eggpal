import { Center, HStack, Text } from '@chakra-ui/react';
import { LuEgg } from 'react-icons/lu';

const Brand = () => (
  <HStack gap="2.5">
    <Center boxSize="8" rounded="lg" bg="brand.solid" color="brand.contrast">
      <LuEgg />
    </Center>
    <Text as="span" fontSize="lg" fontWeight="semibold" letterSpacing="tight">
      EggPal
    </Text>
  </HStack>
);

export default Brand;
