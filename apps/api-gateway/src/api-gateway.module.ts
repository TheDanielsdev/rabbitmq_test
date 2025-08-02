import { Module } from '@nestjs/common';
import { ApiGatewayController } from './api-gateway.controller';
import { ApiGatewayService } from './api-gateway.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ORDER_SERVICE } from './constant';

@Module({
  imports: [
     ClientsModule.register([
          {
            name: ORDER_SERVICE,
            transport: Transport.RMQ,
            options: {
              urls: ['amqp://localhost:5672'],
              queue: 'order_queue',
              queueOptions: {
                durable: true, 
              },
            },
          },
        ]),
  ],
  controllers: [ApiGatewayController],
  providers: [ApiGatewayService],
})
export class ApiGatewayModule {}
