'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Alert,
  Stack,
  Tooltip,
} from '@mui/material';
import {
  PersonAdd as CreateIcon,
  PersonSearch as ReadIcon,
  Edit as UpdateIcon,
  PersonRemove as DeleteIcon,
  PlayArrow as PlayIcon,
  Shield as ShieldIcon,
} from '@mui/icons-material';
import { ActionKey } from '@/types';

interface ProtectedQueriesCardProps {
  isAuthenticated: boolean;
  actionMessage: string | null;
  onAction: (action: ActionKey) => Promise<void>;
}

const ACTION_CONFIG: Record<ActionKey, { label: string; icon: typeof CreateIcon; color: string }> = {
  CREATE_USER: { label: 'Create', icon: CreateIcon, color: '#00E676' },
  READ_USER: { label: 'Read', icon: ReadIcon, color: '#00D9FF' },
  UPDATE_USER: { label: 'Update', icon: UpdateIcon, color: '#FFD740' },
  DELETE_USER: { label: 'Delete', icon: DeleteIcon, color: '#FF5252' },
};

const ACTION_KEYS: ActionKey[] = ['CREATE_USER', 'READ_USER', 'UPDATE_USER', 'DELETE_USER'];

export function ProtectedQueriesCard({
  isAuthenticated,
  actionMessage,
  onAction,
}: ProtectedQueriesCardProps) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box>
          <Typography
            variant="h5"
            component="h3"
            sx={{
              color: 'secondary.main',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              mb: 0.5,
            }}
          >
            <ShieldIcon />
            Protected Queries
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Test permission-guarded GraphQL queries
          </Typography>
        </Box>

        {!isAuthenticated && (
          <Alert severity="info" sx={{ mb: 1 }}>
            Sign in to test protected queries.
          </Alert>
        )}

        <Stack
          direction="row"
          spacing={1.5}
          flexWrap="wrap"
          useFlexGap
          sx={{ flex: 1, alignContent: 'flex-start' }}
        >
          {ACTION_KEYS.map((action) => {
            const config = ACTION_CONFIG[action];
            const Icon = config.icon;

            return (
              <Tooltip
                key={action}
                title={`Test ${action} permission`}
                placement="top"
                arrow
              >
                <span>
                  <Button
                    onClick={() => onAction(action)}
                    disabled={!isAuthenticated}
                    variant="outlined"
                    startIcon={<Icon />}
                    endIcon={<PlayIcon sx={{ fontSize: 16 }} />}
                    sx={{
                      borderColor: config.color,
                      color: config.color,
                      '&:hover': {
                        borderColor: config.color,
                        bgcolor: `${config.color}15`,
                        boxShadow: `0 4px 20px ${config.color}30`,
                      },
                      '&.Mui-disabled': {
                        borderColor: 'rgba(255,255,255,0.1)',
                        color: 'rgba(255,255,255,0.3)',
                      },
                      minWidth: 120,
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '0.75rem',
                    }}
                  >
                    {config.label}
                  </Button>
                </span>
              </Tooltip>
            );
          })}
        </Stack>

        {actionMessage && (
          <Box
            sx={{
              mt: 'auto',
              p: 2,
              borderRadius: 2,
              bgcolor: actionMessage === 'OK'
                ? 'rgba(0, 230, 118, 0.1)'
                : 'rgba(255, 82, 82, 0.1)',
              border: '1px solid',
              borderColor: actionMessage === 'OK'
                ? 'rgba(0, 230, 118, 0.3)'
                : 'rgba(255, 82, 82, 0.3)',
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontFamily: '"JetBrains Mono", monospace',
                color: actionMessage === 'OK' ? 'success.main' : 'error.main',
              }}
            >
              <strong>Result:</strong> {actionMessage}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

