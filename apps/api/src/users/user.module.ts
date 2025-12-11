import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { UserUseCase } from '../application/users/user.usecase';
import { UserResolver } from '../interface/graphql/users/user.resolver';
import { USER_REPOSITORY } from '../application/common/tokens';
import { UserPrismaRepository } from '../infrastructure/users/user.prisma.repository';
import { PermissionsGuard } from '../interface/graphql/guards/permissions.guard';
import { GqlAuthGuard } from '../interface/graphql/guards/gql-auth.guard';

@Module({
  imports: [PassportModule.register({ defaultStrategy: 'jwt' })],
  providers: [
    UserUseCase,
    UserResolver,
    UserPrismaRepository,
    PermissionsGuard,
    GqlAuthGuard,
    { provide: USER_REPOSITORY, useClass: UserPrismaRepository },
  ],
  exports: [UserUseCase, USER_REPOSITORY],
})
export class UserModule {}

