import { Module } from '@nestjs/common';
import { ClienteWebService } from './clienteWeb.service.js';
import { ClienteWebController } from './clienteWeb.controller.js';

@Module({
  controllers:[ClienteWebController],
  providers: [ClienteWebService],
  exports: [ClienteWebService]
})
export class ClienteWebModule {}
