import { Query, Resolver } from '@nestjs/graphql';
import { PermissionsUseCase } from '../../../application/permissions/permissions.usecase';
import { PermissionDefinitionModel } from './models/permission-definition.model';

@Resolver()
export class PermissionsResolver {
  constructor(private readonly permissionsUseCase: PermissionsUseCase) {}

  @Query(() => [PermissionDefinitionModel], { description: 'All available permissions' })
  permissions(): PermissionDefinitionModel[] {
    return this.permissionsUseCase.listAll();
  }
}

