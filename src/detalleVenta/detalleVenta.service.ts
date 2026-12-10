import { Injectable,BadRequestException,NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateDetalleVentaDto } from './DTO/create.detalleVenta.dto.js';



@Injectable()
export class DetalleVentaService {
    constructor(private readonly prisma: PrismaService){}

      async create(dto: CreateDetalleVentaDto) {
    // Valida que venga asociada a un PuntoVenta o a una VentaWeb (pero no ambas vacías ni ambas llenas)
    if (!dto.idPuntoVenta && !dto.idVentaWeb) {
      throw new BadRequestException(
        'Debes indicar idPuntoVenta o idVentaWeb',
      );
    }

    if (dto.idPuntoVenta && dto.idVentaWeb) {
      throw new BadRequestException(
        'Un detalle solo puede pertenecer a PuntoVenta o a VentaWeb, no a ambos',
      );
    }

    // Verifica que exista el producto en Inventario y que haya stock suficiente
    const inventario = await this.prisma.inventario.findUnique({
      where: { id: dto.idInventario },
      include: { catalogo: true },
    });

    if (!inventario) {
      throw new NotFoundException(
        `El producto en inventario con ID ${dto.idInventario} no existe`,
      );
    }

    if (inventario.cant_disponible < dto.cantidad) {
      throw new BadRequestException(
        `Stock insuficiente para SKU ${inventario.sku}. Disponible: ${inventario.cant_disponible}`,
      );
    }

    // Guarda el detalle y descontar el inventario dentro de una transacción segura
    return this.prisma.$transaction(async (tx) => {
      await tx.inventario.update({
        where: { id: dto.idInventario },
        data: {
          cant_disponible: { decrement: dto.cantidad },
        },
      });

      return tx.detalleVenta.create({
        data: {
          idPuntoVenta: dto.idPuntoVenta,
          idVentaWeb: dto.idVentaWeb,
          idInventario: dto.idInventario,
          cantidad: dto.cantidad,
          precio_unitario: dto.precio_unitario,
          costo_unitario: dto.costo_unitario,
        },
        include: {
          inventario: {
            include: { catalogo: true },
          },
          punto_venta: true,
          venta_web: true,
        },
      });
    });
  }
  async findAll() {
    return this.prisma.detalleVenta.findMany({
      include: {
        inventario: {
          include: { catalogo: true },
        },
        punto_venta: true,
        venta_web: true,
        garantias: true,
      },
      orderBy: {
        id: 'desc',
      },
    });
  }

  async findOne(id: number){
    const detalle = await this.prisma.detalleVenta.findUnique({
        where: {id},
        include:{
            inventario: {
          include: { catalogo: true },
        },
        punto_venta: true,
        venta_web: true,
        garantias: true,
      },
    });

    if (!detalle) {
      throw new NotFoundException(`Detalle de venta con ID ${id} no encontrado`);
    }

    return detalle;
  }

 }
