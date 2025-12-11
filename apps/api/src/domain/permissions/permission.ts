export enum Permission {
  CREATE_USER = 'CREATE_USER',
  READ_USER = 'READ_USER',
  UPDATE_USER = 'UPDATE_USER',
  DELETE_USER = 'DELETE_USER',
}

export const ALL_PERMISSIONS: Permission[] = [
  Permission.CREATE_USER,
  Permission.READ_USER,
  Permission.UPDATE_USER,
  Permission.DELETE_USER,
];

export const PERMISSION_DESCRIPTIONS: Record<Permission, string> = {
  [Permission.CREATE_USER]: 'Create user resources',
  [Permission.READ_USER]: 'Read user resources',
  [Permission.UPDATE_USER]: 'Update user resources',
  [Permission.DELETE_USER]: 'Delete user resources',
};

