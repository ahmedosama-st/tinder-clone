import {IsIn, IsNotEmpty, IsNumber, IsString} from 'class-validator';
import {Trim} from '../decorators/trim.decorator';

const NODE_ENVS = ['local', 'dev', 'production'] as const;

export class EnvDto {
    @IsNotEmpty()
    @Trim()
    @IsIn(NODE_ENVS)
    NODE_ENV: (typeof NODE_ENVS)[number];

    @IsNotEmpty()
    @IsString()
    DB_HOST: string;

    @IsNotEmpty()
    @IsNumber()
    DB_PORT: number;

    @IsNotEmpty()
    @IsString()
    DB_USER: string;

    @IsNotEmpty()
    @IsString()
    DB_PASS: string;

    @IsNotEmpty()
    @IsString()
    DB_NAME: string;

    @IsNotEmpty()
    @IsString()
    JWT_SECRET: string;

    @IsNotEmpty()
    @IsString()
    JWT_EXPIRES_IN: string;

    @IsNotEmpty()
    @IsString()
    RABBITMQ_URL: string;

    @IsNotEmpty()
    @IsString()
    REDIS_HOST: string;

    @IsNotEmpty()
    @IsNumber()
    REDIS_PORT: number;

    // Services
    @IsNotEmpty()
    @IsNumber()
    API_GATEWAY_PORT: number;

    @IsNotEmpty()
    @IsString()
    AUTH_SERVICE_QUEUE: string;

    @IsNotEmpty()
    @IsString()
    USER_SERVICE_QUEUE: string;

    @IsNotEmpty()
    @IsString()
    MATCH_SERVICE_QUEUE: string;

    @IsNotEmpty()
    @IsString()
    CHAT_SERVICE_QUEUE: string;
}
