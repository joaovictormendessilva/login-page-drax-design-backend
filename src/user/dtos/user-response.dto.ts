import { Exclude } from 'class-transformer';

export class UserResponseDto {
  id: number;
  email: string;
  createdAt: string;
  updatedAt: string;

  @Exclude()
  password: string;
}
