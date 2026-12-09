import { Module } from '@nestjs/common';
import { DetalleVentaService } from './detalle-venta.service.js';
import { DetalleVentaController } from './detalle-venta.controller.js';

@Module({
  providers: [DetalleVentaService],
  controllers: [DetalleVentaController]
})
export class DetalleVentaModule {}
