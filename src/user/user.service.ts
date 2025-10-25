import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { plainToInstance } from 'class-transformer';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dtos/create-user.dto';
import { UserResponseDto } from './dtos/user-response.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(userDto: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.userRepository.findOne({
      where: {
        email: userDto.email,
      },
    });

    this.ensureUserIsNotRegistered(user);

    userDto.password = await bcrypt.hash(userDto.password, 8);

    const createdUser = await this.userRepository.save(userDto);

    return plainToInstance(UserResponseDto, createdUser);
  }

  async getAll(): Promise<UserResponseDto[]> {
    const users = await this.userRepository.find();

    return plainToInstance(UserResponseDto, users);
  }

  //#region PRIVATE

  private ensureUserIsNotRegistered(user: User | null): void {
    if (user) {
      throw new ConflictException('This e-mail is already registered!');
    }
  }

  //#endregion
}
