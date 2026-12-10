import { Module } from '@nestjs/common';
import { HistorialEstadoEnvioController } from './historialEstadoEnvio.controller.js';
import { HistorialEstadoEnvioService } from './historialEstadoEnvio.service.js';

@Module({
  controllers: [HistorialEstadoEnvioController],
  providers: [HistorialEstadoEnvioService], 
  exports: [HistorialEstadoEnvioService],
})
export class HistorialEstadoEnvioModule {}
