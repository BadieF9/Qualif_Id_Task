'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
  Stack,
  Skeleton,
  Alert,
  Avatar,
} from '@mui/material';
import {
  Logout as LogoutIcon,
  Person as PersonIcon,
  CheckCircle,
  Cancel,
} from '@mui/icons-material';
import { User } from '@/types';

interface SessionCardProps {
  user: User | null;
  loading: boolean;
  logoutLoading: boolean;
  error?: string;
  onLogout: () => Promise<void>;
}

export function SessionCard({
  user,
  loading,
  logoutLoading,
  error,
  onLogout,
}: SessionCardProps) {
  const isAuthenticated = Boolean(user);

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography
              variant="h5"
              component="h2"
              sx={{
                color: 'secondary.main',
                fontWeight: 700,
                mb: 0.5,
              }}
            >
              Session
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Current authentication status
            </Typography>
          </Box>
          <Button
            variant="outlined"
            color="secondary"
            size="small"
            onClick={onLogout}
            disabled={!isAuthenticated || logoutLoading}
            startIcon={<LogoutIcon />}
            sx={{
              opacity: isAuthenticated ? 1 : 0.5,
              minWidth: 100,
            }}
          >
            {logoutLoading ? 'Signing out...' : 'Logout'}
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="circular" width={56} height={56} sx={{ mb: 2 }} />
            <Skeleton variant="text" width="60%" height={24} />
            <Skeleton variant="text" width="80%" height={20} />
          </Box>
        ) : user ? (
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Avatar
                sx={{
                  width: 56,
                  height: 56,
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                }}
              >
                {user.username.charAt(0).toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {user.username}
                </Typography>
                <Chip
                  icon={<CheckCircle sx={{ fontSize: 14 }} />}
                  label="Authenticated"
                  color="success"
                  size="small"
                />
              </Box>
            </Box>

            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Permissions:
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {user.permissions.length > 0 ? (
                  user.permissions.map((perm) => (
                    <Chip
                      key={perm}
                      label={perm}
                      size="small"
                      sx={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '0.7rem',
                        bgcolor: 'rgba(0, 217, 255, 0.1)',
                        color: 'primary.light',
                        border: '1px solid rgba(0, 217, 255, 0.2)',
                      }}
                    />
                  ))
                ) : (
                  <Typography variant="caption" color="text.secondary">
                    No permissions assigned
                  </Typography>
                )}
              </Stack>
            </Box>
          </Box>
        ) : (
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              py: 3,
            }}
          >
            <Avatar
              sx={{
                width: 56,
                height: 56,
                bgcolor: 'rgba(255, 82, 82, 0.1)',
                mb: 2,
              }}
            >
              <PersonIcon sx={{ color: 'error.main', fontSize: 28 }} />
            </Avatar>
            <Chip
              icon={<Cancel sx={{ fontSize: 14 }} />}
              label="Not Authenticated"
              color="error"
              size="small"
            />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
              Sign in to access protected resources
            </Typography>
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mt: 'auto' }}>
            {error}
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}

