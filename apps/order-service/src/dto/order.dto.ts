// src/dto/create-notification.dto.ts

import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateOrderDTo {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  product: string;
}
