import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { MIN_LENGTH_PASSWORD } from '../../shared/common/min-length-password';

export class CreateUserDto {
  @IsEmail({}, { message: 'Enter a valid email!' })
  @IsNotEmpty({ message: 'Email is required!' })
  email: string;

  @MinLength(MIN_LENGTH_PASSWORD, { message: `The password must be at least ${MIN_LENGTH_PASSWORD} characters long!` })
  @IsNotEmpty({ message: 'Password is required!' })
  password: string;
}
