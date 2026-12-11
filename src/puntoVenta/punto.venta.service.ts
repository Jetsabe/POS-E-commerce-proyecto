import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js'; 
import { CreatePuntoVentaDto } from './DTO/create.puntoVenta.dto.js';

@Injectable()
export class PuntoVentaService {
  constructor(private readonly prisma: PrismaService) {}

  //  REGISTRA VENTA EN PUNTO FÍSICO (Con descuento automático de inventario)
  async create(dto: CreatePuntoVentaDto, idUsuario: number) {
    //Verifica que la caja esté ABIERTA antes de vender
    const cajaAbierta = await this.prisma.estadoCaja.findFirst({
      where: { estado: 'ABIERTO' },
    });

    if (!cajaAbierta) {
      throw new BadRequestException('No se puede registrar la venta: la caja está cerrada.');
    }

    // Verificar que el usuario (cajero) exista
    const usuarios = await this.prisma.usuario.findUnique({
      where: { id: idUsuario },
    });

    if (!usuarios) {
      throw new NotFoundException(`El usuario con ID ${idUsuario} no existe.`);
    }

    //  Ejecuta todo dentro de una TRANSACCIÓN atómica
    return this.prisma.$transaction(async (tx) => {
      let totalVenta = 0;

      // Preparamos los datos de cada línea de detalle validando stock y precios reales
      const detallesParaGuardar: {
        idInventario: number;
        cantidad: number;
        precio_unitario: number;
        costo_unitario: number;
      }[] = [];

      for (const item of dto.detalles) {
        const productoInv = await tx.inventario.findUnique({
          where: { id: item.idInventario },
          include: { catalogo: true }, // Traemos el catálogo para sacar el precio de venta real
        });

        if (!productoInv) {
          throw new NotFoundException(`El producto en inventario con ID ${item.idInventario} no existe.`);
        }

        if (productoInv.cant_disponible < item.cantidad) {
          throw new BadRequestException(
            `Stock insuficiente para SKU ${productoInv.sku}. Disponible: ${productoInv.cant_disponible}`,
          );
        }

        const precioUnitario = productoInv.catalogo.precio;
        const costoUnitario = productoInv.precio_costo;
        totalVenta += precioUnitario * item.cantidad;

        detallesParaGuardar.push({
          idInventario: item.idInventario,
          cantidad: item.cantidad,
          precio_unitario: precioUnitario,
          costo_unitario: costoUnitario,
        });

        // Descontar del inventario
        await tx.inventario.update({
          where: { id: item.idInventario },
          data: {
            cant_disponible: { decrement: item.cantidad },
          },
        });
      }

      // Genera comprobante único (ej. POS-2026-1733759400123)
      const numeroComprobante = `POS-${new Date().getFullYear()}-${Date.now()}`;

      // Crea la venta junto con sus detalles anidados
      return tx.puntoVenta.create({
        data: {
          idUsuario: idUsuario,
          CiCliente: dto.CiCliente,
          numero_comprobante: numeroComprobante,
          total: totalVenta,
          metodo_de_pago: dto.metodo_de_pago,
          detalle_venta: {
            create: detallesParaGuardar,
          },
        },
        include: {
          usuario: { select: { id: true, nombre: true, role: true } },
          detalle_venta: {
            include: {
              inventario: { include: { catalogo: true } },
            },
          },
        },
      });
    });
  }

  //  LISTA TODAS LAS VENTAS FÍSICAS
  async findAll() {
    return this.prisma.puntoVenta.findMany({
      orderBy: { fechaYhora: 'desc' },
      include: {
        usuario: { select: { id: true, nombre: true } },
        detalle_venta: {
          include: {
            inventario: { include: { catalogo: true } },
          },
        },
      },
    });
  }

  //  BUSCA UNA VENTA POR ID
  async findOne(id: number) {
    const venta = await this.prisma.puntoVenta.findUnique({
      where: { id },
      include: {
        usuario: { select: { id: true, nombre: true } },
        detalle_venta: {
          include: {
            inventario: { include: { catalogo: true } },
          },
        },
      },
    });

    if (!venta) {
      throw new NotFoundException(`La venta con ID ${id} no existe.`);
    }

    return venta;
  }
}
