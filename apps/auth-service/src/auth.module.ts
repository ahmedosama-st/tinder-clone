import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@entities/user.entity';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { env } from '../../../libs/common/env';
import { getPostgresDbConfig } from '../../../libs/config/typeorm.config';

@Module({
  imports: [
    TypeOrmModule.forRoot(getPostgresDbConfig()),
    TypeOrmModule.forFeature([User]),
    JwtModule.register({
      secret: env('JWT_SECRET'),
      signOptions: { expiresIn: env('JWT_EXPIRES_IN') },
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
