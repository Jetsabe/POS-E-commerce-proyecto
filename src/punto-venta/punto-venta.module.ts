import { Module } from '@nestjs/common';
import { PuntoVentaController } from './punto-venta.controller.js';

@Module({
  controllers: [PuntoVentaController]
})
export class PuntoVentaModule {}
