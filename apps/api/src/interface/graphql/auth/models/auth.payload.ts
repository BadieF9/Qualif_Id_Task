import { Field, ObjectType } from '@nestjs/graphql';
import { UserModel } from '../../users/models/user.model';
import { PermissionDefinitionModel } from '../../permissions/models/permission-definition.model';
import { Permission } from '../../../../domain/permissions/permission';

@ObjectType()
export class AuthPayload {
  @Field()
  success!: boolean;

  @Field({ nullable: true })
  message?: string;

  @Field(() => UserModel, { nullable: true })
  user?: UserModel;

  @Field(() => [PermissionDefinitionModel])
  allPermissions!: PermissionDefinitionModel[];

  @Field(() => [Permission])
  userPermissions!: Permission[];
}

