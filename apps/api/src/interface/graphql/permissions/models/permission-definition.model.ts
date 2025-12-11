import { Field, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Permission } from '../../../../domain/permissions/permission';

registerEnumType(Permission, { name: 'Permission' });

@ObjectType()
export class PermissionDefinitionModel {
  @Field(() => Permission)
  name!: Permission;

  @Field(() => String)
  description!: string;
}

