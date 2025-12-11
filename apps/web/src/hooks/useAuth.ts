'use client';

import { useState, useCallback } from 'react';
import { useQuery, useMutation, useApolloClient } from '@apollo/client';
import { WHO_AM_I, PERMISSIONS, ACTION_QUERIES, ACTION_FIELD_MAP, LOGIN, LOGOUT } from '@/graphql';
import {
  User,
  Permission,
  PermissionDefinition,
  ActionKey,
  WhoAmIResponse,
  PermissionsResponse,
} from '@/types';

interface UseAuthReturn {
  user: User | null;
  permissions: PermissionDefinition[];
  userPermissions: Permission[];
  isAuthenticated: boolean;
  loading: {
    user: boolean;
    permissions: boolean;
    login: boolean;
    logout: boolean;
  };
  error: {
    user?: string;
    login?: string;
  };
  actionMessage: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  executeAction: (action: ActionKey) => Promise<void>;
  clearActionMessage: () => void;
}

export function useAuth(): UseAuthReturn {
  const client = useApolloClient();
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const {
    data: whoData,
    loading: whoLoading,
    error: whoError,
    refetch: refetchWho,
  } = useQuery<WhoAmIResponse>(WHO_AM_I, {
    fetchPolicy: 'cache-and-network',
    errorPolicy: 'ignore',
  });

  const {
    data: permissionsData,
    loading: permsLoading,
    refetch: refetchPermissions,
  } = useQuery<PermissionsResponse>(PERMISSIONS);

  const [loginMutation, { loading: loginLoading, error: loginError }] = useMutation(LOGIN, {
    onCompleted: async () => {
      await Promise.all([
        refetchWho(),
        refetchPermissions(),
        client.refetchQueries({ include: 'active' }),
      ]);
    },
  });

  const [logoutMutation, { loading: logoutLoading }] = useMutation(LOGOUT, {
    onCompleted: async () => {
      await client.clearStore();
      setActionMessage('Logged out successfully');
    },
  });

  const login = useCallback(
    async (username: string, password: string) => {
      setActionMessage(null);
      await loginMutation({
        variables: { input: { username, password } },
      });
    },
    [loginMutation]
  );

  const logout = useCallback(async () => {
    setActionMessage(null);
    await logoutMutation();
    await refetchWho();
  }, [logoutMutation, refetchWho]);

  const executeAction = useCallback(
    async (action: ActionKey) => {
      setActionMessage(null);
      try {
        const result = await client.query({
          query: ACTION_QUERIES[action],
          fetchPolicy: 'no-cache',
          errorPolicy: 'none',
        });

        // Check if there are errors in the result
        if (result.errors && result.errors.length > 0) {
          const errorMessage = result.errors[0]?.message || 'Permission denied';
          setActionMessage(errorMessage);
          return;
        }

        const key = ACTION_FIELD_MAP[action];
        const responseValue = result.data?.[key];
        
        if (responseValue === 'OK') {
          setActionMessage('OK');
        } else if (responseValue) {
          setActionMessage(responseValue);
        } else {
          setActionMessage('Permission denied');
        }
      } catch (err: unknown) {
        const error = err as { graphQLErrors?: { message: string }[]; message?: string };
        const message =
          error?.graphQLErrors?.[0]?.message || error?.message || 'Permission denied';
        setActionMessage(message);
      }
    },
    [client]
  );

  const clearActionMessage = useCallback(() => {
    setActionMessage(null);
  }, []);

  const user = whoData?.whoAmI ?? null;
  const permissions = permissionsData?.permissions ?? [];
  const userPermissions: Permission[] = (user?.permissions ?? []) as Permission[];

  return {
    user,
    permissions,
    userPermissions,
    isAuthenticated: Boolean(user),
    loading: {
      user: whoLoading,
      permissions: permsLoading,
      login: loginLoading,
      logout: logoutLoading,
    },
    error: {
      user: whoError?.message,
      login: loginError?.message,
    },
    actionMessage,
    login,
    logout,
    executeAction,
    clearActionMessage,
  };
}

