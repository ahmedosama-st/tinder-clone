import {ConfigService} from '@nestjs/config';
import {plainToInstance} from 'class-transformer';
import {isNotEmpty} from 'class-validator';
import {EnvDto} from './env.dto';

const configService = new ConfigService<EnvDto>();

export const env = <K extends keyof EnvDto>(key: K): EnvDto[K] => {
  const rawValue = configService.get(key);

  if (!isNotEmpty(rawValue)) {
    throw new Error(`Missing environment variable: ${key}`);
  }

  const transformed = plainToInstance(EnvDto, { [key]: rawValue });

  return transformed[key];
};
