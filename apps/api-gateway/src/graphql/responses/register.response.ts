import { User } from '@entities/user.entity';
import { createUnionType, Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
class RegisterResponse {
  @Field()
  success: boolean;

  @Field()
  message: string;

  @Field(() => User, { nullable: true })
  user?: User;
}

@ObjectType()
class RegisterFailed {
  @Field()
  message: string;

  @Field()
  status: number;
}

export const RegisterResult = createUnionType({
  name: 'RegisterResult',
  types: () => [RegisterResponse, RegisterFailed] as const,
  resolveType(value) {
    console.log('🚀 ~ resolveType ~ value: ', value);
    if (value.success) {
      return RegisterResponse;
    }
    return RegisterFailed;
  },
});
