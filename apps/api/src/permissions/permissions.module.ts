import { Module } from '@nestjs/common';
import { PermissionsUseCase } from '../application/permissions/permissions.usecase';
import { PermissionsResolver } from '../interface/graphql/permissions/permissions.resolver';

@Module({
  providers: [PermissionsUseCase, PermissionsResolver],
  exports: [PermissionsUseCase],
})
export class PermissionsModule {}
