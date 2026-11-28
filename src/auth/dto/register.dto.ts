import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Некоректна електронна пошта' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'Пароль повинен містити щонайменше 6 символів' })
  password: string;
}