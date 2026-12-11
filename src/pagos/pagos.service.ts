import { Injectable, HttpException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { EstadoDeEnvio } from '../../generated/prisma/enums.js';

@Injectable()
export class PagosService {
  private readonly mockPayUrl =
    'https://api-mock-payment.' + 'funvaltech.cloud/api/v1/payments';

  constructor(private prisma: PrismaService) {}

  async iniciarPago(ventaWebId: number) {
    // 1. Buscamos la venta real en Neon
    const venta = await this.prisma.ventaWeb.findUnique({
      where: { id: ventaWebId },
    });

    if (!venta) {
      throw new NotFoundException(`La VentaWeb #${ventaWebId} no existe`);
    }

    // 2. Enviamos la petición Server-to-Server a MockPay
    const response = await fetch(this.mockPayUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.MOCKPAY_API_KEY}`,
      },
      body: JSON.stringify({
        amount: venta.total,
        currency: 'USD',
        metadata: {
          order_id: String(venta.id),
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new HttpException(
        data.message || 'Error al comunicarse con MockPay',
        response.status,
      );
    }

    return data;
  }

  async procesarWebhook(payload: any) {
    const orderId =
      payload?.metadata?.order_id || payload?.data?.metadata?.order_id;
    const status = payload?.status || payload?.data?.status;

    if (
      orderId &&
      (status === 'APPROVED' || status === 'PAID' || status === 'SUCCEEDED')
    ) {
      const idVenta = Number(orderId);

      // Actualizamos el estado a PAGADO y dejamos registro en el historial
      await this.prisma.ventaWeb.update({
        where: { id: idVenta },
        data: {
          estado: EstadoDeEnvio.PAGADO,
          historial_envios: {
            create: {
              estado: EstadoDeEnvio.PAGADO,
              comentario: 'Pago aprobado automáticamente vía MockPay Webhook',
            },
          },
        },
      });
    }

    return { received: true };
  }
}
