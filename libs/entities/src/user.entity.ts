import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Base } from '@entities/base.entity';
import { Field, ID, ObjectType } from '@nestjs/graphql';
import { UserProfile } from '@entities/user-profile.entity';
import { Preferences } from '@entities/preferences.entity';
import { Photo } from '@entities/photo.entity';

@Entity('users')
@ObjectType()
export class User extends Base {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column({ unique: true })
  @Field(() => String)
  email: string;

  @Column()
  password: string;

  @Column()
  @Field(() => String)
  firstName: string;

  @Column()
  @Field(() => String)
  lastName: string;

  @Column({ default: true })
  isActive: boolean;

  @Field(() => UserProfile)
  @OneToOne(() => UserProfile, {
    cascade: true,
  })
  @JoinColumn()
  profile: UserProfile;

  @Field(() => Preferences)
  @OneToOne(() => Preferences, {
    cascade: true,
  })
  @JoinColumn()
  preferences: Preferences;

  @Field(() => [Photo], { nullable: true })
  @OneToMany(() => Photo, (photo) => photo.user, { cascade: true })
  photos?: Photo[];
}
