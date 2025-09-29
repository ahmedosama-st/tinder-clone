import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '@entities/user.entity';
import { Base } from '@entities/base.entity';

@ObjectType()
@Entity('photos')
export class Photo extends Base {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  url: string;

  @Field()
  @Column({ default: false })
  isPrimary: boolean;

  @ManyToOne(() => User, (user) => user.photos)
  user: User;
}
