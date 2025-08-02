import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { OrderServiceController } from './order-service.controller';

import { NOTIFICATION_SERVICE } from './constant';
import { OrderService } from './order-service.service';


@Module({
  imports: [
    ClientsModule.register([
      {
        name: NOTIFICATION_SERVICE,
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'],
          queue: 'notification_queue',
          queueOptions: {
            durable: true, 
          },
        },
      },
    ]),
  ],
  controllers: [OrderServiceController],
  providers: [OrderService],
})
export class OrderModule {}