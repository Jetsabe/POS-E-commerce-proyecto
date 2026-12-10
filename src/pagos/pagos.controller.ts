import { Controller, Post, Body, ParseIntPipe } from '@nestjs/common';
import { PagosService } from './pagos.service.js';

@Controller('pagos')
export class PagosController {
  constructor(private readonly pagosService: PagosService) {}

  @Post('iniciar')
  iniciarPago(@Body('ventaWebId', ParseIntPipe) ventaWebId: number) {
    return this.pagosService.iniciarPago(ventaWebId);
  }

  @Post('webhook')
  recibirWebhook(@Body() payload: any) {
    return this.pagosService.procesarWebhook(payload);
  }
}
