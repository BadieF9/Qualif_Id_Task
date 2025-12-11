'use client';

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import {
  Security as SecurityIcon,
  Api as ApiIcon,
} from '@mui/icons-material';

export function Header() {
  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <SecurityIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography
            variant="h6"
            component="h1"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #00D9FF 0%, #FF6B9D 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Auth & Permissions
          </Typography>
        </Box>

        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 2 }}>
          <Chip
            icon={<ApiIcon sx={{ fontSize: 16 }} />}
            label="GraphQL API"
            size="small"
            sx={{
              bgcolor: 'rgba(0, 217, 255, 0.1)',
              color: 'primary.light',
              border: '1px solid rgba(0, 217, 255, 0.2)',
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '0.7rem',
            }}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}

