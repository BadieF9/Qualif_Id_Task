import { Args, Context, Mutation, Resolver } from '@nestjs/graphql';
import { AuthUseCase } from '../../../application/auth/auth.usecase';
import { LoginInput } from './dto/login.input';
import { AuthPayload } from './models/auth.payload';
import { Response } from 'express';

@Resolver()
export class AuthResolver {
  constructor(private readonly authUseCase: AuthUseCase) {}

  @Mutation(() => AuthPayload, { description: 'Login with username/password' })
  async login(
    @Args('input') input: LoginInput,
    @Context('res') res: Response,
  ): Promise<AuthPayload> {
    return this.authUseCase.login(input, res);
  }

  @Mutation(() => Boolean, { description: 'Logout current session' })
  async logout(@Context('res') res: Response): Promise<boolean> {
    return this.authUseCase.logout(res);
  }
}

