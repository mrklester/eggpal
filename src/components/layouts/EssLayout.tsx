import type { ReactNode } from 'react';
import { Box, Button, Flex, HStack, Stack } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import Brand from '../common/Brand';
import { ColorModeButton } from '../ui/color-mode';

/** Shell for the staff (ESS) logging screens. */
const EssLayout = ({ children }: { children: ReactNode }) => (
  <Box minH="100dvh" w="full">
    <Box as="header" bg="bg.panel" borderBottomWidth="1px">
      <Flex h="16" maxW="2xl" mx="auto" px="4" align="center" justify="space-between">
        <Brand />
        <HStack gap="2">
          <ColorModeButton />
          <Button asChild variant="outline" colorPalette="gray" size="sm" rounded="full">
            <Link to="/admin/dashboard">Admin</Link>
          </Button>
        </HStack>
      </Flex>
    </Box>
    <Stack as="main" maxW="2xl" mx="auto" px="4" py={{ base: '6', md: '10' }} gap="6">
      {children}
    </Stack>
  </Box>
);

export default EssLayout;
