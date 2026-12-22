import { Box } from '@chakra-ui/react';
import type { ReactNode } from 'react';

const GameCardContainer = ({ children }: { children: ReactNode }) => {
  return <Box minW={0} h="full" borderRadius={10} overflow="hidden">{children}</Box>;
};

export default GameCardContainer;
