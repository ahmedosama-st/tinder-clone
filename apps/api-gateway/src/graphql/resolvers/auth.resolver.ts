import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { Inject, UsePipes, ValidationPipe } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { RegisterInput } from '../inputs/register.input';
import { LoginInput } from '../inputs/login.input';
import { LoginDto, RegisterDto } from '@dto/auth.dto';
import { RegisterResult } from '../responses/register.response';
import { firstValueFrom } from 'rxjs';
import { LoginResult } from '../responses/login.response';
import { RMQ_COMMANDS } from '../../../../../libs/common/constants';

@Resolver()
export class AuthResolver {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authClient: ClientProxy,
  ) {}

  @Mutation(() => RegisterResult)
  @UsePipes(new ValidationPipe())
  async register(@Args('data') data: RegisterInput) {
    return await firstValueFrom(
      this.authClient.send(
        { cmd: RMQ_COMMANDS.AuthRegister },
        RegisterDto.from(data),
      ),
    );
  }

  @Mutation(() => LoginResult)
  @UsePipes(new ValidationPipe())
  async login(@Args('data') data: LoginInput) {
    return await firstValueFrom(
      this.authClient.send(
        { cmd: RMQ_COMMANDS.AuthLogin },
        LoginDto.from(data),
      ),
    );
  }
}
