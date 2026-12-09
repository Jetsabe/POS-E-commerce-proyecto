import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEstadoCajaDto } from './DTO/create.estadoCaja.dto.js';
import { UpdateEstadoCajaDto } from './DTO/update.estadoCaja.dto.js';



@Injectable()
export class EstadoCajaService {}
