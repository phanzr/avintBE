import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async createUser(dto: CreateUserDto): Promise<User> {
    const existing = await this.prisma.user.findUnique({ where: { id: dto.id } });
    if (existing) throw new ConflictException('User already exists');

    return this.prisma.user.create({
      data: {
        id: dto.id,
        email: dto.email,
        name: dto.name,
      },
    });
  }

  async findByFirebaseUid(uid: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id: uid } });
  }

  async findByFirebaseUidOrThrow(uid: string): Promise<User> {
    const user = await this.findByFirebaseUid(uid);
    if (!user) throw new NotFoundException('User not found in database');
    return user;
  }
}
