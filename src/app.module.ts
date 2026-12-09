import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { CatalogoModule } from './catalogo/catalogo.module.js';
import { InventarioModule } from './inventario/inventario.module.js';
import { UsuarioModule } from './usuario/usuario.module.js';
import { EstadoCajaModule } from './estadoCaja/estadoCaja.module.js';
import { PuntoVentaService } from './punto-venta/punto-venta.service.js';
import { PuntoVentaModule } from './punto-venta/punto-venta.module.js';
import { ClienteWebController } from './cliente-web/cliente-web.controller.js';
import { ClienteWebModule } from './cliente-web/cliente-web.module.js';
import { GarantiaModule } from './garantia/garantia.module.js';
import { GarantiaService } from './garantia/garantia.service.js';
import { GarantiaController } from './garantia/garantia.controller.js';
import { DetalleVentaModule } from './detalle-venta/detalle-venta.module.js';
import { HistorialEstadoEnvioModule } from './historial-estado-envio/historial-estado-envio.module.js';
import { HistorialEstadoEnvioService } from './historial-estado-envio/historial-estado-envio.service.js';
import { HistorialEstadoEnvioController } from './historial-estado-envio/historial-estado-envio.controller.js';
import { VentaWebModule } from './venta-web/venta-web.module.js';
import { VentaWebService } from './venta-web/venta-web.service.js';
import { AuthModule } from './Auth/auth.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'proyecto-e-commerce',
    }),
    PrismaModule,
    CatalogoModule,
    InventarioModule,
    UsuarioModule,
    EstadoCajaModule,
    PuntoVentaModule,
    ClienteWebModule,
    VentaWebModule,
    HistorialEstadoEnvioModule,
    DetalleVentaModule,
    GarantiaModule,
    AuthModule
  ],
  controllers: [AppController, ClienteWebController, HistorialEstadoEnvioController, GarantiaController],
  providers: [AppService, PuntoVentaService, VentaWebService, HistorialEstadoEnvioService, GarantiaService],
})
export class AppModule {}
