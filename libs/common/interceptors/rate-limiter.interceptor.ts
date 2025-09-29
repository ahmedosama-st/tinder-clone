import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import Redis from 'ioredis';
import { GqlExecutionContext } from '@nestjs/graphql';
import { TooManyRequestsException } from '../exceptions/too-many-requests.exception';
import { env } from '../env';

@Injectable()
export class RateLimitInterceptor implements NestInterceptor {
  private readonly redis: Redis;

  private readonly limit = 10;
  private readonly windowSec = 60;

  constructor() {
    this.redis = new Redis({
      host: env('REDIS_HOST'),
      port: env('REDIS_PORT'),
    });
  }

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const gqlContext = GqlExecutionContext.create(context);
    const { req, connection } = gqlContext.getContext();

    let ip: string;

    if (connection) {
      ip =
        connection.context?.headers?.['x-forwarded-for']
          ?.split(',')[0]
          .trim() ||
        connection.context?.connection?.remoteAddress ||
        'unknown';
    } else {
      ip =
        req?.headers?.['x-forwarded-for']?.split(',')[0].trim() ||
        req?.ip ||
        req?.connection?.remoteAddress ||
        req?.socket?.remoteAddress ||
        'unknown';
    }

    console.log('🚀 ~ RateLimitInterceptor ~ ip: ', ip);

    const key = `rate_limit:${ip}`;
    const current = await this.redis.incr(key);

    if (current === 1) {
      await this.redis.expire(key, this.windowSec);
    }

    if (current > this.limit) {
      throw new TooManyRequestsException(
        'Too many requests. Please try again later.',
      );
    }

    return next.handle();
  }
}
