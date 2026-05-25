import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  id: string; // Firebase UID

  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  name: string;
}
