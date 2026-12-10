import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EstadoDeEnvio } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateHistorialEstadoEnvioDto } from './DTO/create.historialEstadoEnvio.dto.js';


@Injectable()
export class HistorialEstadoEnvioService {
    constructor(private readonly prisma: PrismaService ){}


  async create(dto: CreateHistorialEstadoEnvioDto, idUsuario?: number) {
    // Buscamos si la venta web existe (y traemos sus productos por si se cancela)
    const venta = await this.prisma.ventaWeb.findUnique({
      where: { id: dto.idVentaWeb },
      include: { detalle_venta: true },
    });

    if (!venta) {
      throw new NotFoundException(
        `La venta web con ID ${dto.idVentaWeb} no existe`,
      );
    }

    // Evitamos modificar pedidos que ya terminaron o se cancelaron
    if (venta.estado === EstadoDeEnvio.CANCELADO) {
      throw new BadRequestException(
        'No se puede agregar historial a una venta que ya está cancelada',
      );
    }

    if (
      venta.estado === EstadoDeEnvio.ENTREGADO &&
      dto.estado === EstadoDeEnvio.CANCELADO
    ) {
      throw new BadRequestException(
        'No se puede cancelar una venta que ya fue entregada',
      );
    }

    // Ejecutamos todo junto en una transacción segura
    return this.prisma.$transaction(async (tx) => {
      // Si el nuevo estado es CANCELADO, devolvemos las unidades al inventario
      if (dto.estado === EstadoDeEnvio.CANCELADO) {
        for (const detalle of venta.detalle_venta) {
          await tx.inventario.update({
            where: { id: detalle.idInventario },
            data: {
              cant_disponible: { increment: detalle.cantidad },
            },
          });
        }
      }

      // Guardamos el nuevo registro en HistorialEstadoEnvio
      const nuevoHistorial = await tx.historialEstadoEnvio.create({
        data: {
          idVentaWeb: dto.idVentaWeb,
          idUsuario: idUsuario ?? dto.idUsuario,
          estado: dto.estado,
          comentario: dto.comentarios,
        },
        include: {
          venta_web: {
            select: { id: true, numero_ticket: true, estado: true },
          },
          usuario: {
            select: { id: true, nombre: true, correo: true },
          },
        },
      });

      // Actualizamos el estado actual en la tabla VentaWeb para que coincidan
      await tx.ventaWeb.update({
        where: { id: dto.idVentaWeb },
        data: { estado: dto.estado },
      });

      return nuevoHistorial;
    });
  }
  

  async findAll() {
    return this.prisma.historialEstadoEnvio.findMany({
      orderBy: { fechaYhora: 'desc' },
      include: {
        venta_web: {
          select: {
            id: true,
            numero_ticket: true,
            nombre_envio: true,
            estado: true,
          },
        },
        usuario: {
          select: {
            id: true,
            nombre: true,
          },
        },
      },
    });
  }

    async findByVentaWeb(idVentaWeb: number) {
    const venta = await this.prisma.ventaWeb.findUnique({
      where: { id: idVentaWeb },
    });

    if (!venta) {
      throw new NotFoundException(
        `La venta web con ID ${idVentaWeb} no existe`,
      );
    }

    return this.prisma.historialEstadoEnvio.findMany({
      where: { idVentaWeb },
      orderBy: { fechaYhora: 'asc' },
      include: {
        usuario: {
          select: {
            id: true,
            nombre: true,
          },
        },
      },
    });
  }

}

