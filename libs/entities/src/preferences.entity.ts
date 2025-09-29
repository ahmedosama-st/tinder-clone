import { Field, ID, ObjectType } from '@nestjs/graphql';
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '@entities/user.entity';
import { Base } from '@entities/base.entity';

@ObjectType()
@Entity('preferences')
export class Preferences extends Base {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field({ nullable: true })
  @Column({ nullable: true })
  minAge?: number;

  @Field({ nullable: true })
  @Column({ nullable: true })
  maxAge?: number;

  @Field({ nullable: true })
  @Column({ nullable: true })
  maxDistanceKm?: number;

  @Field({ nullable: true })
  @Column({ nullable: true })
  gender?: string;

  @OneToOne(() => User, (user) => user.preferences)
  @JoinColumn()
  user: User;
}
