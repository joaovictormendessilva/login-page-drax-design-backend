import { IsNotEmpty, MinLength } from 'class-validator';
import { MIN_LENGTH_PASSWORD } from 'src/shared/common/min-length-password';

export class LoginDto {
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @MinLength(MIN_LENGTH_PASSWORD, { message: `The password must be at least ${MIN_LENGTH_PASSWORD} characters long!` })
  @IsNotEmpty({ message: 'Email is required' })
  password: string;
}
