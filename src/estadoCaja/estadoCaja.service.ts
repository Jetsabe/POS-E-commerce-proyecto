import { Injectable, BadRequestException, NotFoundException} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEstadoCajaDto } from './DTO/create.estadoCaja.dto.js';
import { UpdateEstadoCajaDto } from './DTO/update.estadoCaja.dto.js';



@Injectable()
export class EstadoCajaService {
  // Base fija para dar vueltas 
  private readonly BASE_INICIAL_CAJA = 100000;

  constructor(private readonly prisma: PrismaService) {}

  // ABRIR CAJA (Asignación automática de base fija)
  async abrirCaja(dto: CreateEstadoCajaDto) {
    const cajaAbierta = await this.prisma.estadoCaja.findFirst({
      where: { estado: 'ABIERTO' },
    });

    if (cajaAbierta) {
      throw new BadRequestException('Ya existe una sesión de caja abierta actualmente.');
    }

    const usuarioExiste = await this.prisma.usuario.findUnique({
      where: { id: dto.idUsuario },
    });

    if (!usuarioExiste) {
      throw new NotFoundException(`El usuario con ID ${dto.idUsuario} no existe.`);
    }

    return this.prisma.estadoCaja.create({
      data: {
        idUsuario: dto.idUsuario,
        montoApertura: this.BASE_INICIAL_CAJA,
        estado: 'ABIERTO',
      },
    });
  }

  //CONSULTAR ESTADO ACTUAL EN TIEMPO REAL
  async obtenerCajaActual() {
    const caja = await this.prisma.estadoCaja.findFirst({
      where: { estado: 'ABIERTO' },
      include: { usuario: true },
    });

    if (!caja) {
      throw new NotFoundException('No hay ninguna caja abierta en este momento.');
    }

    const totalVentasEfectivo = await this.sumarVentasEfectivo(
      caja.fechaYhoraApertura,
      new Date(),
    );

    return {
      ...caja,
      totalVentasEfectivo,
      montoEsperadoEnCaja: caja.montoApertura + totalVentasEfectivo,
    };
  }

  //CERRAR CAJA Y REALIZAR ARQUEO
  async cerrarCaja(dto: UpdateEstadoCajaDto) {
    if (dto.montoCierre == null || !Number.isInteger(dto.montoCierre)) {
    throw new BadRequestException('El monto de cierre es obligatorio y debe ser un número entero.');
  }
    const caja = await this.prisma.estadoCaja.findFirst({
      where: { estado: 'ABIERTO' },
    });

    if (!caja) {
      throw new NotFoundException('No hay ninguna caja abierta para cerrar.');
    }

    const fechaCierre = new Date();
    const totalVentasEfectivo = await this.sumarVentasEfectivo(
      caja.fechaYhoraApertura,
      fechaCierre,
    );

    const montoSistema = caja.montoApertura + totalVentasEfectivo;
    const diferencia = dto.montoCierre - montoSistema; // 0 = exacto, <0 = faltante, >0 = sobrante
    const dineroARetirar = Math.max(0, dto.montoCierre - this.BASE_INICIAL_CAJA);

    const cajaCerrada = await this.prisma.estadoCaja.update({
      where: { id: caja.id },
      data: {
        fechaYhoraCierre: fechaCierre,
        montoSistema,
        montoCierre: dto.montoCierre,
        estado: 'CERRADO',
      },
    });

    return {
      ...cajaCerrada,
      totalVentasEfectivo,
      diferencia,
      dineroARetirar,
    };
  }

  // HISTORIAL DE CIERRES
  async obtenerHistorial() {
    return this.prisma.estadoCaja.findMany({
      orderBy: { fechaYhoraApertura: 'desc' },
      include: { usuario: true },
    });
  }

  // Suma las ventas en efectivo de PuntoVenta en el turno
  private async sumarVentasEfectivo(inicio: Date, fin: Date): Promise<number> {
    const ventas = await this.prisma.puntoVenta.aggregate({
      _sum: { total: true },
      where: {
        fechaYhora: {
          gte: inicio,
          lte: fin,
        },
        metodo_de_pago: 'EFECTIVO',
      },
    });

    return ventas._sum.total ?? 0;
  }
}
