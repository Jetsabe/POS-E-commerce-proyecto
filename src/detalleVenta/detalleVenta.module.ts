import { Module } from '@nestjs/common';
import { DetalleVentaService } from './detalleVenta.service.js';
import { DetalleVentaController } from './detalleVenta.controller.js';

@Module({
  providers: [DetalleVentaService],
  controllers: [DetalleVentaController],
  exports: [DetalleVentaService]
})
export class DetalleVentaModule {}
