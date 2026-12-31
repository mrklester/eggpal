import { Box, Flex } from '@chakra-ui/react';
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../Admin/Sidebar';
import TopNav from '../Admin/TopNav';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Flex h="100dvh" w="full">
      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      <Flex direction="column" flex="1" minW={0}>
        <TopNav onOpenSidebar={() => setIsSidebarOpen(true)} />
        <Box as="main" flex="1" overflowY="auto" px={{ base: '4', md: '8' }} py={{ base: '6', md: '8' }}>
          <Box maxW="6xl" mx="auto">
            <Outlet />
          </Box>
        </Box>
      </Flex>
    </Flex>
  );
};

export default AdminLayout;
