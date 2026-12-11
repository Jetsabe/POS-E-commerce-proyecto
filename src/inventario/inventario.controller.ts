import { Controller, Get, ParseIntPipe, Param, Post, Body, Patch,Delete, Req} from '@nestjs/common'
import { InventarioService } from './inventario.service.js'
import { UpdateInventarioDto } from './DTO/update.inventario.dto.js'
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../Auth/guard/jwt-auth.guard.js'
import { RolesGuard } from '../Auth/guard/roles.guard.js'
import { Roles } from '../Auth/decorators/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'
import { CreateInventarioDto } from './DTO/create.inventario.dto.js'


@ApiTags('inventario')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('inventario')
export class InventarioController {
  constructor(private readonly inventarioService: InventarioService) {}

  @Roles('ADMIN')
  @ApiOperation({summary: 'Crear producto nuevo al stock'})
  @Post()
  create(@Body() createInventarioDto: CreateInventarioDto){
    return this.inventarioService.create(createInventarioDto)
  }
  @Roles('ADMIN','CAJERO','VENDEDOR')
  @ApiOperation({summary: 'Productos por ID en stock'})
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.inventarioService.findOne(id, req.user?.role);
  }
  
  @Roles('ADMIN','CAJERO','VENDEDOR')
  @ApiOperation({summary: 'Todos los productos en stock'})
  @Get()
  findAll() {
    return this.inventarioService.findAll()
  }

  @Roles('ADMIN','CAJERO')
  @ApiOperation({summary: 'Actualizar stock'})
  @Patch(':id')
  update(
      @Param('id', ParseIntPipe) id: number,
      @Body() updateInventarioDto: UpdateInventarioDto,
    ) {
      return this.inventarioService.update(id, updateInventarioDto);
    }


  @Roles('ADMIN')
  @ApiOperation({summary: 'Eliminar producto de stock'})
  @Delete(':id')
  remove(@Param('id', ParseIntPipe)id: number ){
    return this.inventarioService.remove(id);
  }

}