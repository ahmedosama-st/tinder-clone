import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getPostgresDbConfig } from '../../../libs/config/typeorm.config';

@Module({
  imports: [TypeOrmModule.forRoot(getPostgresDbConfig())],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
