import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Estado del Sistema')
@Controller()
export class AppController {
  @Get()
  @ApiOperation({ summary: 'Verificar que la API esté en línea' })
  healthCheck() {
    return {
      status: 'OK',
      servicio: 'API E-Commerce & POS',
      fecha: new Date(),
    };
  }
}
