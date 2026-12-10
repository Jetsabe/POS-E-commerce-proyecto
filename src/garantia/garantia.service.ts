import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateGarantiaDto } from './DTO/create.garantia.dto.js';
import { UpdateGarantiaDto } from './DTO/update.garantia.dto.js';

@Injectable()
export class GarantiaService {
    constructor(private readonly prisma: PrismaService){}


      async create(dto: CreateGarantiaDto) {
    // Verificar que exista el detalle de venta asociado
    const detalleVenta = await this.prisma.detalleVenta.findUnique({
      where: { id: dto.idDetalleVenta },
    });

    if (!detalleVenta) {
      throw new NotFoundException(
        `El detalle de venta con ID ${dto.idDetalleVenta} no existe`,
      );
    }

    //Si envían idUsuario, verificar que exista
    if (dto.idUsuario) {
      const usuario = await this.prisma.usuario.findUnique({
        where: { id: dto.idUsuario },
      });

      if (!usuario) {
        throw new NotFoundException(
          `El usuario con ID ${dto.idUsuario} no existe`,
        );
      }
    }

    // Crear la garantía (fecha_reclamo y resolucion = PENDIENTE se ponen solos por Prisma)
    return this.prisma.garantia.create({
      data: {
        idDetalleVenta: dto.idDetalleVenta,
        idUsuario: dto.idUsuario,
        motivo: dto.motivo,
        observacion: dto.observacion,
      },
      include: {
        detalle_venta: {
          include: {
            inventario: {
              include: { catalogo: true },
            },
          },
        },
        usuario: true,
      },
    });
  }

    async findAll() {
    return this.prisma.garantia.findMany({
      include: {
        detalle_venta: true,
        usuario: true,
      },
      orderBy: {
        id: 'desc',
      },
    });
  }
  async findOne(id: number) {
    const garantia = await this.prisma.garantia.findUnique({
      where: { id },
      include: {
        detalle_venta: true,
        usuario: true,
      },
    });

    if (!garantia) {
      throw new NotFoundException(`Garantía con ID ${id} no encontrada`);
    }

    return garantia;
  }
  async update(id: number, dto: UpdateGarantiaDto) {
    //Verificar que exista la garantía
    await this.findOne(id);

    //Actualizar (si envían resolución y no fecha, pone la fecha actual automáticamente)
    return this.prisma.garantia.update({
      where: { id },
      data: {
        ...dto,
        ...(dto.resolucion &&
          dto.resolucion !== 'PENDIENTE' &&
          !dto.fecha_resolucion && {
            fecha_resolucion: new Date(),
          }),
      },
      include: {
        detalle_venta: true,
        usuario: true,
      },
    });
  }
}
