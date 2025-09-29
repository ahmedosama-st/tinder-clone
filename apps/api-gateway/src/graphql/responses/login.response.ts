import { createUnionType, Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
class Tokens {
  @Field()
  access_token: string;

  @Field({ nullable: true })
  refresh_token?: string;
}

@ObjectType()
class AuthFailed {
  @Field()
  message: string;

  @Field()
  status: number;
}

@ObjectType()
class LoginResponse {
  @Field({ nullable: true })
  tokens?: Tokens;
}

export const LoginResult = createUnionType({
  name: 'LoginResult',
  types: () => [LoginResponse, AuthFailed] as const,
  resolveType(value) {
    if (value.tokens) {
      return LoginResponse;
    }
    if (value.message && value.status) {
      return AuthFailed;
    }
    return null;
  },
});
