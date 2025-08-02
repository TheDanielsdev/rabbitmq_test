// apps/order-service/src/order.controller.ts

import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { CreateOrderDTo } from './dto/order.dto';
import { OrderService } from './order-service.service';


@Controller()
export class OrderServiceController {
  constructor(private readonly orderService: OrderService) {}

  @EventPattern('order_started')
  handleOrderCreated(@Payload() data: CreateOrderDTo) {
    console.log('Order received:', data);
    this.orderService.notify(data);
  }
}
