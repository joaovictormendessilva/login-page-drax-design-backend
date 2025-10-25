import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { User } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async login(user: LoginDto) {
    const registredUser = await this.userRepository.findOne({
      where: {
        email: user.email,
      },
    });

    this.ensureUserIsRegistered(registredUser);
    await this.ensurePasswordIsCorrect(registredUser!.password, user.password);

    const payload = { username: registredUser?.email, sub: registredUser?.id };

    return { access_token: this.jwtService.sign(payload) };
  }

  //#region PRIVATE
  private ensureUserIsRegistered(user: User | null): void {
    if (!user) {
      throw new NotFoundException('User not found!');
    }
  }

  private async ensurePasswordIsCorrect(registeredPassword: string, enteredPassword: string): Promise<void> {
    const isCorrect = await bcrypt.compare(enteredPassword, registeredPassword);

    if (!isCorrect) {
      throw new UnauthorizedException('Invalid Password!');
    }
  }

  //#endregion
}
