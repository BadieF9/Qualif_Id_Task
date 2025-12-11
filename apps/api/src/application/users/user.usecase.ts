import { Inject, Injectable } from '@nestjs/common';
import { USER_REPOSITORY } from '../common/tokens';
import { UserRepository } from '../../domain/users/user.repository';
import { UserEntity } from '../../domain/users/user.entity';

@Injectable()
export class UserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

  async getById(id: number): Promise<UserEntity | null> {
    return this.userRepository.findById(id);
  }
}

