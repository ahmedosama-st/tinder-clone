import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Base } from '@entities/base.entity';

@ObjectType()
@Entity('user_profiles')
export class UserProfile extends Base {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  firstName: string;

  @Field()
  @Column()
  lastName: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  bio?: string;

  @Field()
  @Column()
  age: number;

  @Field()
  @Column()
  gender: string;

  @Field()
  @Column('float')
  lat: number;

  @Field()
  @Column('float')
  lng: number;
}
