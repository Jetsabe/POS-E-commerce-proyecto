import { Controller, Post, Body } from '@nestjs/common';
import { PagosService } from './pagos.service.js';
import { IniciarPagoDto } from './Dto/iniciarpago.dto.js';

@Controller('pagos')
export class PagosController {
  constructor(private readonly pagosService: PagosService) {}

  @Post('iniciar')
  iniciarPago(@Body() dto: IniciarPagoDto) {
    return this.pagosService.iniciarPago(dto.ventaWebId);
  }

  @Post('webhook')
  recibirWebhook(@Body() payload: any) {
    return this.pagosService.procesarWebhook(payload);
  }
}
