import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ORDER_SERVICE } from './constant';
import { CreateOrderDTo } from 'apps/order-service/src/dto/order.dto';

@Injectable()
export class ApiGatewayService {
  constructor(
    @Inject(ORDER_SERVICE) private readonly client: ClientProxy,
  ) {}
  getHello(): string {
    return 'Hello World!';
  }

    async sentTOOrderService(order: CreateOrderDTo) {   
  
      // Emit message to OrderService
      this.client.emit('order_started', {
        email: order.email,
        product: order.product,
      });
    }
}
