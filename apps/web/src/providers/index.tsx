'use client';

import { ReactNode } from 'react';
import { ThemeProvider } from './ThemeProvider';
import { ApolloProvider } from './ApolloProvider';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider>
      <ApolloProvider>
        {children}
      </ApolloProvider>
    </ThemeProvider>
  );
}

