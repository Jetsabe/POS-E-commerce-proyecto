import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../Auth/guard/jwt-auth.guard.js'
import { RolesGuard } from '../Auth/guard/roles.guard.js'
import { Roles } from '../Auth/decorators/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'
import { CreateHistorialEstadoEnvioDto } from './DTO/create.historialEstadoEnvio.dto.js';
import { HistorialEstadoEnvioService } from './historialEstadoEnvio.service.js';

@ApiTags('historialEstadoEnvio')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('historialEstadoEnvio')
export class HistorialEstadoEnvioController {
    constructor(private readonly historialEstadoEnvioService: HistorialEstadoEnvioService){}
    
    @Roles('ADMIN','CAJERO','VENDEDOR')
    @ApiOperation({summary:'Crear Historial'})
    @Post()
    create(@Body() createHistorialEstadoEnvioDto: CreateHistorialEstadoEnvioDto){
         return this.historialEstadoEnvioService.create(createHistorialEstadoEnvioDto)
    }
    
    @Roles('ADMIN','CAJERO','VENDEDOR')
    @ApiOperation({summary: 'Historial de ventas'})
    @Get()
    findAll(){
        return this.historialEstadoEnvioService.findAll()
    }
    
    @Roles('ADMIN','CAJERO','VENDEDOR')
    @ApiOperation({summary: 'Historial de ventas por Id'})
    @Get(':id')
    findOne(@Param('id', ParseIntPipe)id: number){
        return this.historialEstadoEnvioService.findByVentaWeb(id)
    }
    }

