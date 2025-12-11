import { gql } from '@apollo/client';

export const WHO_AM_I = gql`
  query WhoAmI {
    whoAmI {
      id
      username
      permissions
    }
  }
`;

export const PERMISSIONS = gql`
  query Permissions {
    permissions {
      name
      description
    }
  }
`;

export const CREATE_USER_CHECK = gql`
  query CreateUserCheck {
    createUser
  }
`;

export const READ_USER_CHECK = gql`
  query ReadUserCheck {
    readUser
  }
`;

export const UPDATE_USER_CHECK = gql`
  query UpdateUserCheck {
    updateUser
  }
`;

export const DELETE_USER_CHECK = gql`
  query DeleteUserCheck {
    deleteUser
  }
`;

export const ACTION_QUERIES = {
  CREATE_USER: CREATE_USER_CHECK,
  READ_USER: READ_USER_CHECK,
  UPDATE_USER: UPDATE_USER_CHECK,
  DELETE_USER: DELETE_USER_CHECK,
} as const;

export const ACTION_FIELD_MAP: Record<string, string> = {
  CREATE_USER: 'createUser',
  READ_USER: 'readUser',
  UPDATE_USER: 'updateUser',
  DELETE_USER: 'deleteUser',
};

