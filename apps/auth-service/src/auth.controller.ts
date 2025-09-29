import { Controller } from '@nestjs/common';
import { AuthService } from './auth.service';
import { MessagePattern } from '@nestjs/microservices';
import { LoginDto, RegisterDto } from '@dto/auth.dto';
import { RMQ_COMMANDS } from '../../../libs/common/constants';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @MessagePattern({ cmd: RMQ_COMMANDS.AuthRegister })
  async register(data: RegisterDto) {
    return this.authService.register(data);
  }

  @MessagePattern({ cmd: RMQ_COMMANDS.AuthLogin })
  async login(data: LoginDto) {
    return this.authService.login(data);
  }
}
