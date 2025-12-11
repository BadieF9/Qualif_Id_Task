import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
  Inject,
} from '@nestjs/common';
import { Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { LoginInput } from '../../interface/graphql/auth/dto/login.input';
import { UserRepository } from '../../domain/users/user.repository';
import { USER_REPOSITORY, PASSWORD_HASHER, TOKEN_SERVICE } from '../common/tokens';
import { PasswordHasher } from './password-hasher';
import { TokenService } from './token.service';
import { PermissionsUseCase } from '../permissions/permissions.usecase';
import { AuthPayload } from '../../interface/graphql/auth/models/auth.payload';

@Injectable()
export class AuthUseCase {
  private readonly cookieName: string;
  private readonly cookieMaxAgeMs: number;

  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
    @Inject(PASSWORD_HASHER)
    private readonly passwordHasher: PasswordHasher,
    @Inject(TOKEN_SERVICE)
    private readonly tokenService: TokenService,
    private readonly configService: ConfigService,
    private readonly permissionsUseCase: PermissionsUseCase,
  ) {
    this.cookieName = this.configService.get<string>('COOKIE_NAME') || 'qid';
    this.cookieMaxAgeMs =
      this.configService.get<number>('COOKIE_MAX_AGE') || 1000 * 60 * 60 * 24;
  }

  async login(input: LoginInput, res: Response): Promise<AuthPayload> {
    const user = await this.userRepository.findByUsername(input.username);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const isPasswordValid = await this.passwordHasher.compare(
      input.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id,
      username: user.username,
      permissions: user.permissions,
    };
    const token = await this.tokenService.sign(payload);

    res.cookie(this.cookieName, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: this.configService.get<string>('NODE_ENV') === 'production',
      maxAge: this.cookieMaxAgeMs,
      path: '/',
    });

    return {
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        username: user.username,
        permissions: user.permissions,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      allPermissions: this.permissionsUseCase.listAll(),
      userPermissions: user.permissions,
    };
  }

  async logout(res: Response): Promise<boolean> {
    if (!res) {
      throw new BadRequestException('Response object is required');
    }
    res.clearCookie(this.cookieName, { path: '/' });
    return true;
  }
}

