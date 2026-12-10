import { Module } from '@nestjs/common';
import { VentaWebController } from './ventaWeb.controller.js';
import { VentaWebService } from './ventaWeb.service.js';

@Module({
  controllers: [VentaWebController],
  providers: [VentaWebService], 
  exports: [VentaWebService],
})
export class VentaWebModule {}