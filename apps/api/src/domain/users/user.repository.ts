import { UserEntity } from './user.entity';

export interface UserRepository {
  findById(id: number): Promise<UserEntity | null>;
  findByUsername(username: string): Promise<UserEntity | null>;
}

