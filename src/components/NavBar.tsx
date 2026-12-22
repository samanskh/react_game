import { HStack, Image, Text } from '@chakra-ui/react';
import logo from '@/assets/logo.webp';
import ColorModeSwitch from '@/ColorModeSwitch';

const NavBar = () => (
  <HStack as="header" justifyContent="space-between" py={3}>
    <HStack>
      <Image src={logo} boxSize="44px" alt="" />
      <Text fontWeight="bold">Game Hub</Text>
    </HStack>
    <ColorModeSwitch />
  </HStack>
);

export default NavBar;
