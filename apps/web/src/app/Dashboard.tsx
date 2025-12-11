'use client';

import { Container, Grid, Box, Typography, Fade } from '@mui/material';
import {
  LoginForm,
  SessionCard,
  PermissionsCard,
  ProtectedQueriesCard,
} from '@/components';
import { useAuth } from '@/hooks';

export function Dashboard() {
  const {
    user,
    permissions,
    userPermissions,
    isAuthenticated,
    loading,
    error,
    actionMessage,
    login,
    logout,
    executeAction,
  } = useAuth();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Fade in timeout={600}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              mb: 1,
              background: 'linear-gradient(135deg, #E8F4F8 0%, #8BA4B4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Authenticate, inspect permissions, and test guarded GraphQL queries.
          </Typography>
        </Box>
      </Fade>

      <Grid container spacing={3}>
        {/* Login Form */}
        <Grid item xs={12} md={6}>
          <Fade in timeout={800}>
            <Box sx={{ height: '100%' }}>
              <LoginForm
                onLogin={login}
                loading={loading.login}
                error={error.login}
              />
            </Box>
          </Fade>
        </Grid>

        {/* Session Card */}
        <Grid item xs={12} md={6}>
          <Fade in timeout={1000}>
            <Box sx={{ height: '100%' }}>
              <SessionCard
                user={user}
                loading={loading.user}
                logoutLoading={loading.logout}
                error={error.user}
                onLogout={logout}
              />
            </Box>
          </Fade>
        </Grid>

        {/* Permissions Card */}
        <Grid item xs={12} md={6}>
          <Fade in timeout={1200}>
            <Box sx={{ height: '100%' }}>
              <PermissionsCard
                permissions={permissions}
                userPermissions={userPermissions}
                loading={loading.permissions}
                isAuthenticated={isAuthenticated}
              />
            </Box>
          </Fade>
        </Grid>

        {/* Protected Queries Card */}
        <Grid item xs={12} md={6}>
          <Fade in timeout={1400}>
            <Box sx={{ height: '100%' }}>
              <ProtectedQueriesCard
                isAuthenticated={isAuthenticated}
                actionMessage={actionMessage}
                onAction={executeAction}
              />
            </Box>
          </Fade>
        </Grid>
      </Grid>
    </Container>
  );
}

