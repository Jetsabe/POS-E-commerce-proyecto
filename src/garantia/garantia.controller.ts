import { Controller,Post,Body, Get, Param, ParseIntPipe, Patch } from '@nestjs/common';
import { GarantiaService } from './garantia.service.js';
import { CreateGarantiaDto } from './DTO/create.garantia.dto.js';
import { UpdateGarantiaDto } from './DTO/update.garantia.dto.js';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../Auth/guard/jwt-auth.guard.js'
import { RolesGuard } from '../Auth/guard/roles.guard.js'
import { Roles } from '../Auth/decorators/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'
import { Role } from '../../generated/prisma/enums.js';


@ApiTags('garantia')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('garantia')
export class GarantiaController {
    constructor(private readonly garantiaService: GarantiaService){}

    @Roles('ADMIN','CAJERO','VENDEDOR')
    @ApiOperation({summary:'Crear garantia'})
    @Post()
    create(@Body() createGarantiaDto: CreateGarantiaDto){
        return this.garantiaService.create(createGarantiaDto)
    }

    @Roles('ADMIN','VENDEDOR','CAJERO')
    @ApiOperation({summary: 'Todas las garantias'})
    @Get()
    findAll(){
        return this.garantiaService.findAll()
    }

    @Roles('ADMIN','CAJERO','VENDEDOR')
    @ApiOperation({summary:'Garantias por Id'})
    @Get(':id')
    findOne(@Param('id', ParseIntPipe)id: number){
        return this.garantiaService.findOne(id)
    }

    @Roles('ADMIN','CAJERO')
    @ApiOperation({summary:'Actualizar garantia'})
    @Patch(':id')
    update(@Param('id', ParseIntPipe)id: number,
    @Body() updateGarantiaDto: UpdateGarantiaDto,
    ){  
        return this.garantiaService.update(id, updateGarantiaDto)
    }
}
