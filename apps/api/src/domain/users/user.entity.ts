import { Permission } from '../permissions/permission';

export interface UserEntity {
  id: number;
  username: string;
  password: string;
  permissions: Permission[];
  createdAt: Date;
  updatedAt: Date;
}

