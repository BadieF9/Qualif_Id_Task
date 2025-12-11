import type { Metadata } from 'next';
import { Box } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import { Providers } from '@/providers';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: 'Auth & Permissions Dashboard',
  description: 'NestJS GraphQL + Next.js permissions demo with MUI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Sora:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AppRouterCacheProvider>
          <Providers>
            <Box
              sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Header />
              <Box component="main" sx={{ flex: 1 }}>
                {children}
              </Box>
            </Box>
          </Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

