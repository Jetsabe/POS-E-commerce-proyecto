import { Module } from '@nestjs/common';
import { PuntoVentaController } from './punto.venta.controller.js';
import { PuntoVentaService } from './punto.venta.service.js';

@Module({
  providers: [PuntoVentaService],
  controllers: [PuntoVentaController],
  exports: [PuntoVentaService]
})
export class PuntoVentaModule {}
