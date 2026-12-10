import { Module } from '@nestjs/common';
import { EstadoCajaController } from './estadoCaja.controller.js';
import { EstadoCajaService } from './estadoCaja.service.js';

@Module({
  controllers: [EstadoCajaController],
  providers: [EstadoCajaService],
  exports: [EstadoCajaService]
})
export class EstadoCajaModule {}
