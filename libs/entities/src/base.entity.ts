import {BeforeInsert, BeforeUpdate, CreateDateColumn, Entity, UpdateDateColumn} from 'typeorm';
import dayjs from 'dayjs';

@Entity()
export class Base {
    @CreateDateColumn({
        name: 'created_at',
    })
    createdAt: Date | undefined;

    @UpdateDateColumn({
        name: 'updated_at',
        nullable: true,
    })
    updatedAt: Date | undefined;

    @BeforeUpdate()
    updatedTimestamps(): void {
        this.updatedAt = dayjs().toDate();
    }

    @BeforeInsert()
    createdTimestamps(): void {
        this.createdAt = dayjs().toDate();
    }
}
