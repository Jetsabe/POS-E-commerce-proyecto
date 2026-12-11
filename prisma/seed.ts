import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Limpiando tablas y reiniciando IDs a 1...');

  await prisma.$executeRawUnsafe(`
    TRUNCATE TABLE 
      "garantia", 
      "historial_estado_envio", 
      "detalleVenta", 
      "ventaWeb", 
      "punto_venta", 
      "estado_caja", 
      "inventario", 
      "catalogo", 
      "clienteWeb", 
      "usuario" 
    RESTART IDENTITY CASCADE;
  `);

  const hashedPassword = await bcrypt.hash('password123', 10);

  // 1. USUARIOS (1 cuenta por cada rol: ADMIN, CAJERO, VENDEDOR)
  const admin = await prisma.usuario.create({
    data: {
      nombre: 'Laura Gómez',
      correo: 'admin@deportes.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  const cajero = await prisma.usuario.create({
    data: {
      nombre: 'Andrés Morales',
      correo: 'cajero@deportes.com',
      password: hashedPassword,
      role: 'CAJERO',
    },
  });

  const vendedor = await prisma.usuario.create({
    data: {
      nombre: 'Sofía Castro',
      correo: 'vendedor@deportes.com',
      password: hashedPassword,
      role: 'VENDEDOR',
    },
  });

  // 2. CLIENTE WEB (1 cuenta rol CLIENTE)
  const cliente = await prisma.clienteWeb.create({
    data: {
      nombre: 'Carlos Mendoza',
      correo: 'carlos.cliente@gmail.com',
      telefono: '3001234567',
      password: hashedPassword,
      activo: true,
    },
  });

  // 3. ESTADO DE CAJA (1 turno ABIERTO para permitir ventas POS)
  await prisma.estadoCaja.create({
    data: {
      idUsuario: cajero.id,
      montoApertura: 200000,
      estado: 'ABIERTO',
    },
  });

  // 4. CATÁLOGO (1 producto base)
  const catalogo = await prisma.catalogo.create({
    data: {
      nombre: 'Sudadera Térmica Pro',
      categoria: 'SUDADERA',
      material: 'Algodón Perchado 320g',
      precio: 95000,
    },
  });

  // 5. INVENTARIO (1 variante con stock suficiente)
  const inventario = await prisma.inventario.create({
    data: {
      idCatalogo: catalogo.id,
      sku: 'SUD-NEG-M-001',
      talla: 'M',
      color: 'NEGRO',
      cant_disponible: 25,
      proveedor: 'Textiles Deportivos SAS',
      precio_costo: 45000,
    },
  });

  // 6. PUNTO DE VENTA (1 venta física)
  const puntoVenta = await prisma.puntoVenta.create({
    data: {
      idUsuario: cajero.id,
      CiCliente: '1020304050',
      numero_comprobante: 'POS-2026-0001',
      total: 95000,
      metodo_de_pago: 'EFECTIVO',
    },
  });

  // 7. VENTA WEB (1 pedido en línea)
  const ventaWeb = await prisma.ventaWeb.create({
    data: {
      origen: 'WEB',
      idClienteWeb: cliente.id,
      idUsuario: vendedor.id,
      numero_ticket: 'WEB-2026-0001',
      estado: 'ENTREGADO',
      nombre_envio: 'Carlos Mendoza',
      telefono_envio: '3001234567',
      direccion_envio: 'Calle 100 # 19-61, Bogotá',
      referencias_envio: 'Portería principal',
      total: 95000,
    },
  });

  // 8. HISTORIAL ESTADO ENVÍO (1 registro asociado a la VentaWeb #1)
  await prisma.historialEstadoEnvio.create({
    data: {
      idVentaWeb: ventaWeb.id,
      idUsuario: vendedor.id,
      estado: 'ENTREGADO',
      comentario: 'Pedido entregado sin novedad',
    },
  });

  // 9. DETALLE DE VENTA (1 línea asociada a VentaWeb #1)
  const detalleVenta = await prisma.detalleVenta.create({
    data: {
      idVentaWeb: ventaWeb.id,
      idInventario: inventario.id,
      cantidad: 1,
      precio_unitario: 95000,
      costo_unitario: 45000,
    },
  });

  // 10. GARANTÍA (1 reclamo asociado al DetalleVenta #1)
  await prisma.garantia.create({
    data: {
      idDetalleVenta: detalleVenta.id,
      idUsuario: admin.id,
      motivo: 'Costura suelta en el puño',
      observacion: 'En revisión por control de calidad',
      resolucion: 'PENDIENTE',
    },
  });

  console.log('Seed mínimo cargado con éxito (1 registro por tabla).');
}

main()
  .catch((e) => {
    console.error('Error al ejecutar el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
