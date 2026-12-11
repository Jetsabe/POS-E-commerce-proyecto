import { Body, Controller, Param, ParseIntPipe, Post, Get, Patch } from '@nestjs/common';
import { UsuarioService } from './usuario.service.js';
import { UpdateUsuarioDto } from './DTO/update.usuario.dto.js';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../Auth/guard/jwt-auth.guard.js'
import { RolesGuard } from '../Auth/guard/roles.guard.js'
import { Roles } from '../Auth/decorators/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'
import { CreateUsuarioDto } from './DTO/create.usuario.dto.js';




@ApiTags('usuario')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('usuario')
export class UsuarioController {
    constructor(private readonly usuarioService:UsuarioService){}

  @Roles('ADMIN')  
  @ApiOperation({ summary: 'Crear usuario' })
  @Post()
  create(@Body() createUsuarioDto: CreateUsuarioDto) {
    return this.usuarioService.create(createUsuarioDto);
  }
  @Roles('ADMIN','CAJERO')
  @ApiOperation({ summary: 'Obtener usuario por ID'})
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe)id:number){
    return this.usuarioService.findOne(id);
  }

  @Roles('ADMIN','CAJERO')
  @ApiOperation({ summary: 'Obtener todos los usuarios' })
  @Get()
  findAll() {
    return this.usuarioService.findAll();
  }
  
  @Roles('ADMIN')
  @ApiOperation({summary: 'Actualizar usuario'})
  @Patch(':id')
  update(@Param('id', ParseIntPipe)id: number,
  @Body() updateUsuarioDto: UpdateUsuarioDto,
){
    return this.usuarioService.update(id,updateUsuarioDto)
}

@Roles('ADMIN')
@ApiOperation({summary: 'Eliminar usuario'})
remove(@Param('id', ParseIntPipe)id: number){
    return this.usuarioService.remove(id);
}
  
 }