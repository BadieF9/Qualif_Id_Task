import { Field, ObjectType } from '@nestjs/graphql';
import { Permission } from '../../../../domain/permissions/permission';

@ObjectType()
export class UserModel {
  @Field()
  id!: number;

  @Field()
  username!: string;

  @Field(() => [Permission])
  permissions!: Permission[];

  @Field()
  createdAt!: Date;

  @Field()
  updatedAt!: Date;
}

