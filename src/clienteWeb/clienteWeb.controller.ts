import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ClienteWebService } from './clienteWeb.service.js';
import { CreateClienteWebDto } from './DTO/create.clienteWeb.dto.js';
import { UpdateClienteWebDto } from './DTO/update.clienteWeb.dto.js';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../Auth/guard/jwt-auth.guard.js'
import { RolesGuard } from '../Auth/guard/roles.guard.js'
import { Roles } from '../Auth/decorators/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'
import { Request } from '@nestjs/common';




@ApiTags('clienteWeb')
@Controller('clienteWeb')
export class ClienteWebController {
    constructor(private readonly clienteWebService: ClienteWebService){}

    
    @ApiOperation({summary:'Crear usuario'})
    @Post()
    create(@Body() createClienteWebDto: CreateClienteWebDto){
        return this.clienteWebService.create(createClienteWebDto)
    }
    
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @ApiOperation({summary: ' Obtener todos los clientes'})
    @Get()
    findAll(){
       return this.clienteWebService.findAll()
    }
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @ApiOperation({summary:'Obtener clientes por ID'})
    @Get(':id')
    findOne(@Param('id', ParseIntPipe)id: number){
        return this.clienteWebService.findOne(id)
    }
    
    
 
     @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('CLIENTE')
  @ApiOperation({ summary: 'Actualizar mi cuenta' })
  @Patch('mi-cuenta')
  updateMiCuenta(
    @Request() req: { user: { id: number } },
    @Body() updateClienteWebDto: UpdateClienteWebDto,
  ) {
    return this.clienteWebService.update(req.user.id!, updateClienteWebDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('CLIENTE')
  @ApiOperation({ summary: 'Eliminar mi cuenta' })
  @Delete('mi-cuenta')
  eliminarMiCuenta(@Request() req: { user: { id: number } }) {
    return this.clienteWebService.remove(req.user.id!);
  

}
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @ApiOperation({summary:'Eliminar usuario'})
    @Delete(':id')
    remove(@Param('id', ParseIntPipe)id: number){
        return this.clienteWebService.remove(id)
    }

}
