import { HttpStatus, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '@entities/user.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { LoginDto, RegisterDto } from '@dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const hashed = await bcrypt.hash(dto.password, 10);

    if (await this.findByEmail(dto.email)) {
      return {
        status: HttpStatus.CONFLICT,
        message: 'Email already in use',
      };
    }

    const user = this.userRepo.create({
      email: dto.email,
      password: hashed,
      firstName: dto.firstName,
      lastName: dto.lastName,
    });
    await this.userRepo.save(user);

    return {
      user,
      success: true,
      message: 'User registered successfully',
    };
  }

  async findByEmail(email: string) {
    return this.userRepo.findOne({ where: { email } });
  }

  async login(dto: LoginDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email } });
    if (!user)
      return {
        message: 'Invalid credentials',
        status: HttpStatus.UNAUTHORIZED,
      };

    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid)
      return {
        message: 'Invalid credentials',
        status: HttpStatus.UNAUTHORIZED,
      };

    const token = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
    });
    return { tokens: { access_token: token } };
  }
}
