import { Button, Flex, HStack, IconButton } from '@chakra-ui/react';
import { FaRegUserCircle } from 'react-icons/fa';
import { FiMenu } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { ColorModeButton } from '../ui/color-mode';

interface TopNavProps {
  onOpenSidebar: () => void;
}

const TopNav = ({ onOpenSidebar }: TopNavProps) => (
  <Flex
    as="header"
    h="16"
    flexShrink={0}
    px={{ base: '4', md: '8' }}
    align="center"
    justify={{ base: 'space-between', md: 'end' }}
    bg="bg.panel"
    borderBottomWidth="1px"
  >
    <IconButton
      display={{ base: 'inline-flex', md: 'none' }}
      aria-label="Open menu"
      variant="ghost"
      colorPalette="gray"
      size="sm"
      onClick={onOpenSidebar}
    >
      <FiMenu />
    </IconButton>
    <HStack gap="2">
      <ColorModeButton />
      <Button asChild variant="outline" colorPalette="gray" size="sm" rounded="full">
        <Link to="/log-homepage">ESS</Link>
      </Button>
      <FaRegUserCircle size="24" aria-hidden />
    </HStack>
  </Flex>
);

export default TopNav;
