'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Skeleton,
  Alert,
  Divider,
} from '@mui/material';
import {
  Security as SecurityIcon,
  CheckCircle,
  Cancel,
  Info as InfoIcon,
} from '@mui/icons-material';
import { Permission, PermissionDefinition } from '@/types';

interface PermissionsCardProps {
  permissions: PermissionDefinition[];
  userPermissions: Permission[];
  loading: boolean;
  isAuthenticated: boolean;
}

export function PermissionsCard({
  permissions,
  userPermissions,
  loading,
  isAuthenticated,
}: PermissionsCardProps) {
  const userPermissionSet = new Set(userPermissions);

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="h5"
            component="h3"
            sx={{
              color: 'primary.main',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              mb: 0.5,
            }}
          >
            <SecurityIcon />
            Permissions
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Available system permissions
          </Typography>
        </Box>

        {!isAuthenticated && (
          <Alert
            severity="warning"
            icon={<InfoIcon />}
            sx={{ mb: 2 }}
          >
            Sign in to see which permissions you have.
          </Alert>
        )}

        {loading ? (
          <Box>
            {[1, 2, 3, 4].map((i) => (
              <Box key={i} sx={{ py: 1.5 }}>
                <Skeleton variant="text" width="40%" height={20} />
                <Skeleton variant="text" width="70%" height={16} />
              </Box>
            ))}
          </Box>
        ) : (
          <List disablePadding sx={{ flex: 1 }}>
            {permissions.map((perm, index) => {
              const hasPerm = userPermissionSet.has(perm.name);
              const isLast = index === permissions.length - 1;

              return (
                <Box key={perm.name}>
                  <ListItem
                    sx={{
                      px: 0,
                      py: 1.5,
                      alignItems: 'flex-start',
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 36, mt: 0.5 }}>
                      {isAuthenticated ? (
                        hasPerm ? (
                          <CheckCircle sx={{ color: 'success.main', fontSize: 20 }} />
                        ) : (
                          <Cancel sx={{ color: 'error.main', fontSize: 20 }} />
                        )
                      ) : (
                        <SecurityIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Typography
                            component="span"
                            sx={{
                              fontFamily: '"JetBrains Mono", monospace',
                              fontSize: '0.85rem',
                              fontWeight: 600,
                              color: 'text.primary',
                            }}
                          >
                            {perm.name}
                          </Typography>
                          {isAuthenticated && (
                            <Chip
                              label={hasPerm ? 'Granted' : 'Denied'}
                              color={hasPerm ? 'success' : 'error'}
                              size="small"
                              sx={{ height: 20, fontSize: '0.65rem' }}
                            />
                          )}
                        </Box>
                      }
                      secondary={perm.description}
                      secondaryTypographyProps={{
                        variant: 'body2',
                        color: 'text.secondary',
                      }}
                    />
                  </ListItem>
                  {!isLast && <Divider sx={{ borderColor: 'divider' }} />}
                </Box>
              );
            })}
          </List>
        )}

        {isAuthenticated && userPermissions.length > 0 && (
          <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
              Your permissions ({userPermissions.length}):
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {userPermissions.map((perm) => (
                <Chip
                  key={perm}
                  label={perm}
                  size="small"
                  color="success"
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '0.65rem',
                  }}
                />
              ))}
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

