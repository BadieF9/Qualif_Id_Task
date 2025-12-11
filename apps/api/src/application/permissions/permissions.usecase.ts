import {
  ALL_PERMISSIONS,
  PERMISSION_DESCRIPTIONS,
  Permission,
} from '../../domain/permissions/permission';
import { Injectable } from '@nestjs/common';

export interface PermissionDefinition {
  name: Permission;
  description: string;
}

@Injectable()
export class PermissionsUseCase {
  listAll(): PermissionDefinition[] {
    return ALL_PERMISSIONS.map((permission) => ({
      name: permission,
      description: PERMISSION_DESCRIPTIONS[permission],
    }));
  }
}

