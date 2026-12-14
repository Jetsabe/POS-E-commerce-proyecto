import { Body, Controller, Get, Patch, Post, Req } from '@nestjs/common';
import { EstadoCajaService } from './estadoCaja.service.js';
import { CreateEstadoCajaDto } from './DTO/create.estadoCaja.dto.js';
import { UpdateEstadoCajaDto } from './DTO/update.estadoCaja.dto.js';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../Auth/guard/jwt-auth.guard.js'
import { RolesGuard } from '../Auth/guard/roles.guard.js'
import { Roles } from '../Auth/decorators/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'



@ApiTags('estadoCaja')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('estadoCaja')
export class EstadoCajaController {
    constructor(private readonly estadoCajaService: EstadoCajaService){}

@Roles('ADMIN','CAJERO')    
@ApiOperation({summary: 'Abrir caja'})
@Post()
abrirCaja(@Req() req: any, @Body() dto: CreateEstadoCajaDto) {
  return this.estadoCajaService.abrirCaja(req.user.id, dto);
} 

@Roles('CAJERO','ADMIN')
@ApiOperation({summary: 'Estado actual de la caja'})
@Get('actual')
estadoActual(){ 
return this.estadoCajaService.obtenerCajaActual()
 }
@Roles('ADMIN')
 @ApiOperation({summary: 'Obtener historial'})
 @Get('historial')
 obtenerHistorial(){
    return this.estadoCajaService.obtenerHistorial()
 }

 @Roles('ADMIN','CAJERO')
 @ApiOperation({summary: 'Cerrar caja'})
 @Patch('cerrar')
 cerrarCaja(@Body() DTO: UpdateEstadoCajaDto){
    return this.estadoCajaService.cerrarCaja(DTO)
 }
 }
