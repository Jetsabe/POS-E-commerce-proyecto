import { Module } from '@nestjs/common';
import { GarantiaController } from './garantia.controller.js';
import { GarantiaService } from './garantia.service.js';

@Module({
    controllers: [GarantiaController],
    providers: [GarantiaService],
    exports: [GarantiaService]
})
export class GarantiaModule {}
