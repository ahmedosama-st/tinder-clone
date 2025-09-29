import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { env } from '../../../libs/common/env';
import { UserModule } from './user.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(UserModule, {
    transport: Transport.RMQ,
    options: {
      urls: [env('RABBITMQ_URL')],
      queue: 'user_queue',
      queueOptions: { durable: true },
    },
  });

  await app.listen();
}

bootstrap();
