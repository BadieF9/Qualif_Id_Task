import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserRepository } from '../../domain/users/user.repository';
import { UserEntity } from '../../domain/users/user.entity';
import { Permission } from '../../domain/permissions/permission';

@Injectable()
export class UserPrismaRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: number): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return user
      ? {
          ...user,
          permissions: user.permissions as Permission[],
        }
      : null;
  }

  async findByUsername(username: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { username } });
    return user
      ? {
          ...user,
          permissions: user.permissions as Permission[],
        }
      : null;
  }
}

