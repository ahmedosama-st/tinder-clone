import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { ConfigModule } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';

// Services (API Gateway → MS communication)
import { UserService } from './services/user.service';
import { MatchService } from './services/match.service';
import { ChatService } from './services/chat.service';

// Resolvers
// Auth
import { JwtModule } from '@nestjs/jwt';
import { GqlAuthGuard } from '../../../libs/common/guards/gql.guard';
import { AuthResolver } from './graphql/resolvers/auth.resolver';
import { HealthResolver } from './graphql/resolvers/health.resolver';
import { env } from '../../../libs/common/env';

@Module({
  imports: [
    // Load env variables
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath:
        env('NODE_ENV') === 'production' ? '.env.docker' : '.env.local',
    }),

    // GraphQL setup
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'apps/api-gateway/schema.gql'),
      playground: true,
      introspection: false,
      path: '/graphql',
      context: ({ req }) => ({ req }),
    }),

    // JWT setup (for authentication)
    JwtModule.registerAsync({
      global: true,
      useFactory: async () => ({
        secret: env('JWT_SECRET') || 'supersecret',
        signOptions: { expiresIn: '7d' },
      }),
    }),

    // Microservices clients
    ClientsModule.registerAsync([
      {
        name: 'USER_SERVICE',
        useFactory: async () => ({
          transport: Transport.RMQ,
          options: {
            urls: [env('RABBITMQ_URL')],
            queue: 'user_queue',
            queueOptions: {
              durable: true,
            },
          },
        }),
      },
      {
        name: 'MATCH_SERVICE',
        useFactory: async () => ({
          transport: Transport.RMQ,
          options: {
            urls: [env('RABBITMQ_URL')],
            queue: 'match_queue',
            queueOptions: {
              durable: true,
            },
          },
        }),
      },
      {
        name: 'CHAT_SERVICE',
        useFactory: async () => ({
          transport: Transport.RMQ,
          options: {
            urls: [env('RABBITMQ_URL')],
            queue: 'chat_queue',
            queueOptions: {
              durable: true,
            },
          },
        }),
      },
      {
        name: 'AUTH_SERVICE',
        useFactory: async () => ({
          transport: Transport.RMQ,
          options: {
            urls: [env('RABBITMQ_URL')],
            queue: 'auth_queue',
            queueOptions: {
              durable: true,
            },
          },
        }),
      },
    ]),
  ],
  providers: [
    // Resolvers
    AuthResolver,
    HealthResolver,

    // Services (proxy to MS)
    UserService,
    MatchService,
    ChatService,

    // Guards
    GqlAuthGuard,
  ],
})
export class ApiGatewayModule {}
