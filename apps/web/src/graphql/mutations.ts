import { gql } from '@apollo/client';

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      success
      message
      user {
        id
        username
        permissions
      }
      allPermissions {
        name
        description
      }
      userPermissions
    }
  }
`;

export const LOGOUT = gql`
  mutation Logout {
    logout
  }
`;

