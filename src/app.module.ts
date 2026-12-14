import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { CatalogoModule } from './catalogo/catalogo.module.js';
import { InventarioModule } from './inventario/inventario.module.js';
import { UsuarioModule } from './usuario/usuario.module.js';
import { EstadoCajaModule } from './estadoCaja/estadoCaja.module.js';
import { PuntoVentaModule } from './puntoVenta/punto.venta.module.js';
import { ClienteWebModule } from './clienteWeb/clienteWeb.module.js';
import { GarantiaModule } from './garantia/garantia.module.js';
import { DetalleVentaModule } from './detalleVenta/detalleVenta.module.js';
import { HistorialEstadoEnvioModule } from './historialEstadoEnvio/historialEstadoEnvio.module.js';
import { VentaWebModule } from './ventaWeb/ventaWeb.module.js';
import { AuthModule } from './Auth/auth.module.js';
import { PagosModule } from './pagos/pagos.module.js';

@Module({
  imports: [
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
    AuthModule,
    PagosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
