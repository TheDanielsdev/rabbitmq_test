import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiGatewayService } from './api-gateway.service';
import { CreateOrderDTo } from 'apps/order-service/src/dto/order.dto';

@Controller('buy')
export class ApiGatewayController {
  constructor(private readonly apiGatewayService: ApiGatewayService,
    
  ) {}

  @Get()
  getHello(): string {
    return this.apiGatewayService.getHello();
  }

  @Post()
  makePurchase(@Body() body: CreateOrderDTo) {
     return this.apiGatewayService.sentTOOrderService(body);

  }
}
