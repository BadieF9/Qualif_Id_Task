import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PermissionsModule } from '../permissions/permissions.module';
import { AuthUseCase } from '../application/auth/auth.usecase';
import { AuthResolver } from '../interface/graphql/auth/auth.resolver';
import { JwtStrategy } from '../infrastructure/auth/jwt.strategy';
import { BcryptHasher } from '../infrastructure/auth/bcrypt.hasher';
import { JwtTokenService } from '../infrastructure/auth/jwt.token.service';
import { PASSWORD_HASHER, TOKEN_SERVICE } from '../application/common/tokens';
import { UserModule } from '../users/user.module';

@Global()
@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({}),
    PermissionsModule,
    UserModule,
  ],
  providers: [
    AuthUseCase,
    AuthResolver,
    JwtStrategy,
    BcryptHasher,
    JwtTokenService,
    { provide: PASSWORD_HASHER, useClass: BcryptHasher },
    { provide: TOKEN_SERVICE, useClass: JwtTokenService },
  ],
  exports: [
    AuthUseCase,
    PASSWORD_HASHER,
    TOKEN_SERVICE,
    PassportModule,
    JwtModule,
  ],
})
export class AuthModule {}

