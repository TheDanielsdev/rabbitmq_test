import { Injectable } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

@Injectable()
export class NotificationServiceService {
  getHello(): string {
    return 'Hello World!';
  }

  
}
