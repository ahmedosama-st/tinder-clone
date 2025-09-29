import { NestFactory } from '@nestjs/core';
import { MatchServiceModule } from './match-service.module';

async function bootstrap() {
  const app = await NestFactory.create(MatchServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
