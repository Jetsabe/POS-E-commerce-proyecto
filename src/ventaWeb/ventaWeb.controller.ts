import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req } from '@nestjs/common';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../Auth/guard/jwt-auth.guard.js'
import { RolesGuard } from '../Auth/guard/roles.guard.js'
import { Roles } from '../Auth/decorators/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'
import { CreateVentaWebDto } from './DTO/create.ventaWeb.dto.js';
import { VentaWebService } from './ventaWeb.service.js';
import { Role } from '../../generated/prisma/enums.js';
import { EstadoDeEnvio } from '../../generated/prisma/enums.js';
import { Request } from '@nestjs/common';

@ApiTags('ventaweb')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard,RolesGuard)
@Controller('ventaWeb')


export class VentaWebController {
    constructor(private readonly ventaWebService: VentaWebService){}
     
   @Roles('ADMIN', 'VENDEDOR', 'CAJERO')
  @ApiOperation({ summary: 'Registrar venta web' })
  @Post()
  crearVenta(@Req() req: any, @Body() createVentaWebDto: CreateVentaWebDto) {
  return this.ventaWebService.create(req.user.id, createVentaWebDto);
  }

  @Roles('ADMIN', 'CAJERO', 'VENDEDOR')
  @ApiOperation({ summary: 'Listar todos los pedidos' })
  @Get()
  findAll() {
    return this.ventaWebService.findAll();
  }

  @Roles('ADMIN', 'CAJERO', 'VENDEDOR')
  @ApiOperation({ summary: 'Buscar pedido por ID' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ventaWebService.findOne(id);
  }

  @Roles('ADMIN', 'CAJERO', 'VENDEDOR')
  @ApiOperation({ summary: 'Actualizar estado del pedido' })
  @Patch(':id/estado')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { estado: EstadoDeEnvio; comentario?: string },
    @Request() req: { user: { id: number } },
  ) {
    return this.ventaWebService.updateEstado(
      id,
      body.estado,
      req.user.id,
      body.comentario,
    );
  }
}