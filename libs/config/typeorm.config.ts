import { env } from '../common/env';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export function getPostgresDbConfig() {
  console.log(
    '🚀 ~ getPostgresDbConfig ~ ',
    __dirname + '/../libs/entities/src/**/*.entity.{ts,js}',
  );
  return {
    type: 'postgres',
    host: env('DB_HOST'),
    port: env('DB_PORT'),
    username: env('DB_USER'),
    password: env('DB_PASS'),
    database: env('DB_NAME'),
    entities: [__dirname + '/../../libs/entities/src/**/*.entity.{ts,js}'],
    migrationsRun: true,
    migrationsTableName: 'migrations',
    migrations: [__dirname + '/migration/*{.ts,.js}'],
    synchronize: env('NODE_ENV') === 'local',
    autoLoadEntities: true,
    keepConnectionAlive: true,
    logging: env('NODE_ENV') === 'local',
    namingStrategy: new SnakeNamingStrategy(),
  } as TypeOrmModuleOptions;
}
