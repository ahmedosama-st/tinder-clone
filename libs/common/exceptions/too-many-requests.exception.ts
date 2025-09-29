import {HttpException, HttpExceptionOptions, HttpStatus} from '@nestjs/common';

export class TooManyRequestsException extends HttpException {
    constructor(objectOrError: string | Record<string, any>, descriptionOrOptions?: HttpExceptionOptions) {
        super(objectOrError, HttpStatus.TOO_MANY_REQUESTS, descriptionOrOptions);
    }
}
