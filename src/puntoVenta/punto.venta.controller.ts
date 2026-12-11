import { Body, Controller, Get, ParseIntPipe, Post,Param , Req} from '@nestjs/common';
import { PuntoVentaService } from './punto.venta.service.js';
import { CreatePuntoVentaDto } from './DTO/create.puntoVenta.dto.js';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../Auth/guard/jwt-auth.guard.js'
import { RolesGuard } from '../Auth/guard/roles.guard.js'
import { Roles } from '../Auth/decorators/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'

@ApiTags('puntoVenta')
@Controller('puntoVenta')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard,RolesGuard)

export class PuntoVentaController {
    constructor(private readonly puntoVentaService: PuntoVentaService){}


@Roles('ADMIN', 'CAJERO')
@ApiOperation({ summary: 'Registrar venta' })
@Post()
registrarVenta(
  @Body() createPuntoVentaDto: CreatePuntoVentaDto, 
  @Req() req: any, 
) {
  const idUsuario = req.user.id; 
  return this.puntoVentaService.create(createPuntoVentaDto, idUsuario);


    }

    @Roles('ADMIN','CAJERO')
    @ApiOperation({summary: 'Lista de todas las ventas'})
    @Get()
    findAll(){
        return this.puntoVentaService.findAll()
    }

    @Roles('ADMIN','CAJERO')
    @ApiOperation({summary:'Lista de ventas por Id'})
    @Get(':id')
    findOne(@Param('id', ParseIntPipe)id:number){
        return this.puntoVentaService.findOne(id)
    }
}
