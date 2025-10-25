import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { UserService } from './user.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { currentUser } from 'src/auth/current-user.decorator';
import { CurrentUserDto } from 'src/auth/dto/current-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('createUser')
  async create(@Body() userDto: CreateUserDto) {
    return await this.userService.create(userDto);
  }

  @Get('getAll')
  async getAll() {
    return await this.userService.getAll();
  }

  @Post('resetPassword')
  @UseGuards(JwtAuthGuard)
  async resetPassword(@currentUser() currentUser: CurrentUserDto) {
    return 'This is a private feature' + currentUser.username;
  }
}
