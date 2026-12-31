import { Box, CloseButton, Drawer, Flex, Icon, Portal, Stack } from '@chakra-ui/react';
import { LuLayoutDashboard } from 'react-icons/lu';
import { MdOutlineAnalytics, MdOutlineHistory, MdOutlineInventory2 } from 'react-icons/md';
import { NavLink } from 'react-router-dom';
import Brand from '../common/Brand';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LuLayoutDashboard },
  { label: 'Logs', to: '/admin/log-history', icon: MdOutlineHistory },
  { label: 'Inventory', to: '/admin/inventory', icon: MdOutlineInventory2 },
  { label: 'Analytics', to: '/admin/analytics', icon: MdOutlineAnalytics },
];

const SidebarMenu = ({ onNavigate }: { onNavigate?: () => void }) => (
  <Stack as="nav" gap="1" aria-label="Admin">
    {NAV_ITEMS.map(({ label, to, icon }) => (
      <Flex
        key={to}
        asChild
        align="center"
        gap="3"
        px="3"
        py="2.5"
        rounded="lg"
        fontSize="sm"
        fontWeight="medium"
        color="fg.muted"
        _hover={{ bg: 'bg.muted', color: 'fg' }}
        _currentPage={{ bg: 'brand.subtle', color: 'brand.fg' }}
        focusVisibleRing="inside"
      >
        <NavLink to={to} onClick={onNavigate}>
          <Icon as={icon} boxSize="5" />
          {label}
        </NavLink>
      </Flex>
    ))}
  </Stack>
);

interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }: SidebarProps) => (
  <>
    <Box as="aside" display={{ base: 'none', md: 'block' }} w="60" flexShrink={0} px="4" bg="bg.panel" borderRightWidth="1px">
      <Flex h="16" align="center" px="3" mb="2">
        <Brand />
      </Flex>
      <SidebarMenu />
    </Box>

    <Drawer.Root open={isSidebarOpen} onOpenChange={(details) => setIsSidebarOpen(details.open)} placement="start">
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content maxW="64">
            <Drawer.Header>
              <Drawer.Title>
                <Brand />
              </Drawer.Title>
            </Drawer.Header>
            <Drawer.Body px="4">
              <SidebarMenu onNavigate={() => setIsSidebarOpen(false)} />
            </Drawer.Body>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" colorPalette="gray" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  </>
);

export default Sidebar;
