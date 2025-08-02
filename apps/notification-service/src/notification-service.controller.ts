import { Controller, Get } from '@nestjs/common';
import { NotificationServiceService } from './notification-service.service';
import { EventPattern, Payload } from '@nestjs/microservices';
import { CreateOrderDTo } from 'apps/order-service/src/dto/order.dto';

@Controller()
export class NotificationServiceController {
  constructor(private readonly notificationServiceService: NotificationServiceService) {}

  @Get()
  getHello(): string {
    return this.notificationServiceService.getHello();
  }

   @EventPattern('order_notis')
    handleOrderCreated(@Payload() data: CreateOrderDTo) {
      console.log('Notification received:', data);
    
    }
 
}
