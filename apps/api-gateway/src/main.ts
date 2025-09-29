import {ValidationPipe} from '@nestjs/common';
import {NestFactory} from '@nestjs/core';
import {ApiGatewayModule} from './api-gateway.module';
import {RateLimitInterceptor} from '../../../libs/common/interceptors/rate-limiter.interceptor';
import {LoggingInterceptor} from '../../../libs/common/interceptors/logging.interceptor';
import {env} from '../../../libs/common/env';

async function bootstrap() {
  const app = await NestFactory.create(ApiGatewayModule);
  app.enableCors('*');

  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );

  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new RateLimitInterceptor(),
  );



  await app.listen(env('API_GATEWAY_PORT'));
}

bootstrap();
