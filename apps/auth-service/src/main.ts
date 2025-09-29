import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { AuthModule } from './auth.module';
import { env } from '../../../libs/common/env';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AuthModule, {
    transport: Transport.RMQ,
    options: {
      urls: [env('RABBITMQ_URL')],
      queue: 'auth_queue',
      queueOptions: { durable: true },
    },
  });

  await app.listen();
}

bootstrap();
