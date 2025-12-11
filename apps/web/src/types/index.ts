export enum Permission {
  CREATE_USER = 'CREATE_USER',
  READ_USER = 'READ_USER',
  UPDATE_USER = 'UPDATE_USER',
  DELETE_USER = 'DELETE_USER',
}

export interface User {
  id: number;
  username: string;
  permissions: Permission[];
  createdAt: string;
  updatedAt: string;
}

export interface PermissionDefinition {
  name: Permission;
  description: string;
}

export interface AuthPayload {
  success: boolean;
  message?: string;
  user?: User;
  allPermissions: PermissionDefinition[];
  userPermissions: Permission[];
}

export interface LoginInput {
  username: string;
  password: string;
}

export interface WhoAmIResponse {
  whoAmI: User;
}

export interface PermissionsResponse {
  permissions: PermissionDefinition[];
}

export interface LoginResponse {
  login: AuthPayload;
}

export interface LogoutResponse {
  logout: boolean;
}

export type ActionKey = 'CREATE_USER' | 'READ_USER' | 'UPDATE_USER' | 'DELETE_USER';

