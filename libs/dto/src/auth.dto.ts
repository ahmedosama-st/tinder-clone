import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { BaseDto } from '@dto/base.dto';

export class RegisterDto extends BaseDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  lastName: string;
}

export class LoginDto extends BaseDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}
