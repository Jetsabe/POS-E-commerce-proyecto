import { Controller, Get, ParseIntPipe, Param, Post, Body, Patch} from '@nestjs/common'
import { CatalogoService } from './catalogo.service.js'
import { CreateCatalogoDto } from './DTO/create.catalogo.dto.js'
import { updateCatalogoDto } from './DTO/update.catalogo.dto.js'
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../Auth/guard/jwt-auth.guard.js'
import { RolesGuard } from '../Auth/guard/roles.guard.js'
import { Roles } from '../Auth/decorators/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'



@ApiTags('catalogo')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('catalogo')
export class CatalogoController {
  constructor(private readonly catalogoService: CatalogoService) {}

  @Roles('ADMIN','CAJERO')
  @ApiOperation({summary: 'Crear producto'})
  @Post()
  create(@Body() createCatalogoDto: CreateCatalogoDto){
    return this.catalogoService.create(createCatalogoDto)
  }

  @ApiOperation({summary: 'Lista de productos por nombre'})
  @Get('nombre/:nombre')
  findByName(@Param('nombre') nombre: string){
    return this.catalogoService.findByName(nombre)
  }

   @ApiOperation({  summary: 'Lista de los productos por ID'})
  @Get (':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.catalogoService.findOne(id);
} 

  @ApiOperation({ summary: 'Lista de todos los productos'})
  @Get()
  findAll() {
    return this.catalogoService.findAll()
  }
  @Roles('ADMIN', 'CAJERO')
  @ApiOperation({ summary: 'Actualizar producto' })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCatalogoDto: updateCatalogoDto,
  ) {
    return this.catalogoService.update(id, updateCatalogoDto);
  }
  
  @ApiOperation({summary: 'Eliminar productos'})
  remove(@Param('id', ParseIntPipe)id: number ){
    return this.catalogoService.remove(id);
  }

 }