import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity, UserRole } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
  ) {}

  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.usersRepository.findOne({
      where: { email },
    });
  }

  async findById(id: string): Promise<UserEntity | null> {
    return this.usersRepository.findOne({
      where: { id },
    });
  }

  async create(email: string, passwordHash: string): Promise<UserEntity> {
    const existingUser = await this.findByEmail(email);

    if (existingUser) {
      throw new ConflictException('Користувач з такою поштою вже існує');
    }

    const user = this.usersRepository.create({
      email,
      passwordHash,
      role: UserRole.CLIENT,
    });

    return this.usersRepository.save(user);
  }
}