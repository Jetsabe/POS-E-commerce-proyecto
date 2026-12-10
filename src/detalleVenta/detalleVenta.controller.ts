import { Controller, Post,Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { DetalleVentaService } from './detalleVenta.service.js';
import { CreateDetalleVentaDto } from './DTO/create.detalleVenta.dto.js';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../Auth/guard/jwt-auth.guard.js'
import { RolesGuard } from '../Auth/guard/roles.guard.js'
import { Roles } from '../Auth/decorators/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'


@ApiTags('detalleVenta')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('detalleVenta')
export class DetalleVentaController {
    constructor(private readonly detalleVentaService: DetalleVentaService){}

    @Roles('ADMIN','CAJERO','VENDEDOR')
    @ApiOperation({summary:'Crear detalle de venta'})
    @Post()
    create(@Body()createDetalleVentaDto: CreateDetalleVentaDto){
        return this.detalleVentaService.create(createDetalleVentaDto)
    }

    @Roles('ADMIN','CAJERO','VENDEDOR')
    @ApiOperation({summary:'Ver todos los detalle de venta'})
    @Get()
    findAll(){
        return this.detalleVentaService.findAll()
    }

    @Roles('ADMIN','CAJERO','VENDEDOR')
    @ApiOperation({summary:'Ver detalle de venta por Id'})
    @Get(':id')
    findOne(@Param('id', ParseIntPipe)id: number){
        return this.detalleVentaService.findOne(id)
    }
}
