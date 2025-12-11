import { Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { UserModel } from './models/user.model';
import { UserUseCase } from '../../../application/users/user.usecase';
import { CurrentUser, RequestUser } from '../decorators/current-user.decorator';
import { GqlAuthGuard } from '../guards/gql-auth.guard';
import { PermissionsGuard } from '../guards/permissions.guard';
import { RequirePermissions } from '../decorators/permissions.decorator';
import { Permission } from '../../../domain/permissions/permission';

@Resolver(() => UserModel)
export class UserResolver {
  constructor(private readonly userUseCase: UserUseCase) {}

  @UseGuards(GqlAuthGuard)
  @Query(() => UserModel, { description: 'Return the authenticated user' })
  async whoAmI(@CurrentUser() user: RequestUser): Promise<UserModel> {
    const dbUser = user?.sub ? await this.userUseCase.getById(user.sub) : null;
    if (!dbUser) {
      throw new Error('User not found');
    }
    return {
      id: dbUser.id,
      username: dbUser.username,
      permissions: dbUser.permissions,
      createdAt: dbUser.createdAt,
      updatedAt: dbUser.updatedAt,
    };
  }

  @UseGuards(GqlAuthGuard, PermissionsGuard)
  @RequirePermissions(Permission.CREATE_USER)
  @Query(() => String)
  createUser(): string {
    return 'OK';
  }

  @UseGuards(GqlAuthGuard, PermissionsGuard)
  @RequirePermissions(Permission.READ_USER)
  @Query(() => String)
  readUser(): string {
    return 'OK';
  }

  @UseGuards(GqlAuthGuard, PermissionsGuard)
  @RequirePermissions(Permission.UPDATE_USER)
  @Query(() => String)
  updateUser(): string {
    return 'OK';
  }

  @UseGuards(GqlAuthGuard, PermissionsGuard)
  @RequirePermissions(Permission.DELETE_USER)
  @Query(() => String)
  deleteUser(): string {
    return 'OK';
  }
}

