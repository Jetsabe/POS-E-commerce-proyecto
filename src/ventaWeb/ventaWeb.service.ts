import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateVentaWebDto } from './DTO/create.ventaWeb.dto.js';
import { EstadoDeEnvio } from '../../generated/prisma/enums.js';



@Injectable()
export class VentaWebService {
    constructor(private readonly prisma: PrismaService){}

   async create(idUsuario: number, createVentaWebDto: CreateVentaWebDto) {
  return this.prisma.ventaWeb.create({
    data: {
      ...createVentaWebDto,
      idUsuario,
      fechaYhora: createVentaWebDto.fechaYhora
        ? new Date(createVentaWebDto.fechaYhora)
        : undefined,
    },
    include: {
      cliente_web: {
        select: { id: true, nombre: true, correo: true, telefono: true },
      },
      usuario: {
        select: { id: true, nombre: true, correo: true },
      },
    },
  });
}

  async findAll() {
    return this.prisma.ventaWeb.findMany({
      orderBy: { id: 'desc' },
      include: {
        cliente_web: {
          select: { id: true, nombre: true, correo: true },
        },
        usuario: {
          select: { id: true, nombre: true },
        },
        detalle_venta: true,
        historial_envios: true,
      },
    });
  }

  async findOne(id: number) {
    const venta = await this.prisma.ventaWeb.findUnique({
      where: { id },
      include: {
        cliente_web: {
          select: { id: true, nombre: true, correo: true, telefono: true },
        },
        usuario: {
          select: { id: true, nombre: true },
        },
        detalle_venta: {
          include: {
            inventario: { include: { catalogo: true } },
          },
        },
        historial_envios: true,
      },
    });

    if (!venta) {
      throw new NotFoundException(`La venta web con ID ${id} no existe`);
    }

    return venta;
  }

  async updateEstado(
    id: number,
    nuevoEstado: EstadoDeEnvio,
    idUsuario?: number,
    comentario?: string,
  ) {
    const venta = await this.prisma.ventaWeb.findUnique({
      where: { id },
      include: { detalle_venta: true },
    });

    if (!venta) {
      throw new NotFoundException(`La venta web con ID ${id} no existe`);
    }

    if (venta.estado === EstadoDeEnvio.CANCELADO) {
      throw new BadRequestException('Esta venta ya se encuentra cancelada');
    }

    if (
      venta.estado === EstadoDeEnvio.ENTREGADO &&
      nuevoEstado === EstadoDeEnvio.CANCELADO
    ) {
      throw new BadRequestException(
        'No se puede cancelar una venta que ya fue entregada (usa el módulo de Garantía)',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      if (nuevoEstado === EstadoDeEnvio.CANCELADO) {
        for (const detalle of venta.detalle_venta) {
          await tx.inventario.update({
            where: { id: detalle.idInventario },
            data: {
              cant_disponible: {
                increment: detalle.cantidad,
              },
            },
          });
        }
      }

      return tx.ventaWeb.update({
        where: { id },
        data: {
          estado: nuevoEstado,
          historial_envios: {
            create: {
              estado: nuevoEstado,
              idUsuario,
              comentario,
            },
          },
        },
        include: {
          historial_envios: {
            orderBy: { fechaYhora: 'asc' },
          },
        },
      });
    });
  }
}