import { Module } from '@nestjs/common';
import { VentaWebController } from './venta-web.controller.js';

@Module({
  controllers: [VentaWebController]
})
export class VentaWebModule {}
