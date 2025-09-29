import {plainToInstance} from 'class-transformer';

export class BaseDto {
    static from<T, V>(this: new () => T, plain: V): T {
        return plainToInstance(this, plain);
    }
}
