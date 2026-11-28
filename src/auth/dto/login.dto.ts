import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Некоректна електронна пошта' })
  email: string;

  @IsString()
  @MinLength(1, { message: 'Пароль обов’язковий' })
  password: string;
}