import { Module } from '@nestjs/common';
import { ClienteWebService } from './cliente-web.service.js';

@Module({
  providers: [ClienteWebService]
})
export class ClienteWebModule {}
