'use client';

import { ChakraProvider } from '@chakra-ui/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { system } from './system';
import { ColorModeProvider, type ColorModeProviderProps } from './color-mode';

const queryClient = new QueryClient();

export function Provider(props: ColorModeProviderProps) {
  return (
    <ChakraProvider value={system}>
      <QueryClientProvider client={queryClient}>
        <ColorModeProvider {...props} />
      </QueryClientProvider>
    </ChakraProvider>
  );
}
