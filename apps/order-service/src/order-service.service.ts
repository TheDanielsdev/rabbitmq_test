// apps/order-service/src/order.service.ts

import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateOrderDTo } from './dto/order.dto';
import { NOTIFICATION_SERVICE } from './constant';

@Injectable()
export class OrderService {
  constructor(
    @Inject(NOTIFICATION_SERVICE) private readonly client: ClientProxy,
  ) {}

  notify(order: CreateOrderDTo) {
    this.client.emit('order_notis', {
      email: order.email,
      product: order.product,
    });
  }
}
