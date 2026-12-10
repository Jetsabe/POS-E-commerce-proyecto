import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Iniciando inyección de datos...');

  const hashedPassword = await bcrypt.hash('password123', 10);


  await prisma.garantia.deleteMany();
  await prisma.historialEstadoEnvio.deleteMany();
  await prisma.detalleVenta.deleteMany();
  await prisma.ventaWeb.deleteMany();
  await prisma.puntoVenta.deleteMany();
  await prisma.estadoCaja.deleteMany();
  await prisma.inventario.deleteMany();
  await prisma.catalogo.deleteMany();

  // ==========================================
  // 1. USUARIOS (EMPLEADOS)
  // ==========================================
  const admin = await prisma.usuario.upsert({
    where: { correo: 'admin@deportes.com' },
    update: { password: hashedPassword },
    create: {
      nombre: 'Laura Gómez',
      correo: 'admin@deportes.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  const cajero = await prisma.usuario.upsert({
    where: { correo: 'cajero@deportes.com' },
    update: { password: hashedPassword },
    create: {
      nombre: 'Andrés Morales',
      correo: 'cajero@deportes.com',
      password: hashedPassword,
      role: 'CAJERO',
    },
  });

  const vendedor = await prisma.usuario.upsert({
    where: { correo: 'vendedor@deportes.com' },
    update: { password: hashedPassword },
    create: {
      nombre: 'Sofía Castro',
      correo: 'vendedor@deportes.com',
      password: hashedPassword,
      role: 'VENDEDOR',
    },
  });

  
    // ==========================================
  // 2. ESTADO DE CAJA (APERTURA Y CIERRE)
  // ==========================================
  await prisma.estadoCaja.createMany({
    data: [
      {
        idUsuario: cajero.id,
        fechaYhoraApertura: new Date('2026-12-06T08:00:00Z'),
        montoApertura: 100000,
        fechaYhoraCierre: new Date('2026-12-06T18:00:00Z'),
        montoSistema: 680000,
        montoCierre: 680000,
        estado: 'CERRADO',
      },
      {
        idUsuario: cajero.id,
        fechaYhoraApertura: new Date('2026-12-07T08:00:00Z'),
        montoApertura: 100000,
        fechaYhoraCierre: null,
        montoSistema: null,
        montoCierre: null,
        estado: 'ABIERTO',
      },
    ],
  });

  // ==========================================
  // 3. CATÁLOGO E INVENTARIO
  // ==========================================
  const catConjuntoPantalon = await prisma.catalogo.create({
    data: {
      nombre: 'Conjunto Deportivo Pro Fit',
      categoria: 'SUDADERA_Y_PANTALON',
      material: 'Interfil grueso',
      precio: 140000,
    },
  });

  const catConjuntoLicra = await prisma.catalogo.create({
    data: {
      nombre: 'Set Training Mujer',
      categoria: 'SUDADERA_Y_LICRA',
      material: 'Suplex de compresión',
      precio: 125000,
    },
  });

  const catSudadera = await prisma.catalogo.create({
    data: {
      nombre: 'Sudadera Oversize Urban',
      categoria: 'SUDADERA',
      material: 'Algodón perchado',
      precio: 85000,
    },
  });

  const inv1 = await prisma.inventario.create({
    data: {
      idCatalogo: catConjuntoPantalon.id,
      sku: 'SUD-NEG-M-001',
      talla: 'M',
      color: 'NEGRO',
      cant_disponible: 20,
      proveedor: 'Textiles Medellín S.A.',
      precio_costo: 75000,
    },
  });

  const inv2 = await prisma.inventario.create({
    data: {
      idCatalogo: catConjuntoPantalon.id,
      sku: 'SUD-GRI-L-002',
      talla: 'L',
      color: 'GRIS',
      cant_disponible: 15,
      proveedor: 'Confecciones El Dorado Bogotá',
      precio_costo: 75000,
    },
  });

  const inv3 = await prisma.inventario.create({
    data: {
      idCatalogo: catConjuntoLicra.id,
      sku: 'LIC-MAR-S-003',
      talla: 'S',
      color: 'MARRON',
      cant_disponible: 18,
      proveedor: 'Importadora Deportiva Cali',
      precio_costo: 65000,
    },
  });

  const inv4 = await prisma.inventario.create({
    data: {
      idCatalogo: catSudadera.id,
      sku: 'SUD-NEG-XL-004',
      talla: 'XL',
      color: 'NEGRO',
      cant_disponible: 10,
      proveedor: 'Fábrica Textil Antioquia',
      precio_costo: 45000,
    },
  });

  // ==========================================
  // 4. VENTAS FÍSICAS (PUNTO DE VENTA POS)
  // ==========================================
  await prisma.puntoVenta.create({
    data: {
      idUsuario: cajero.id,
      CiCliente: '24.590.282',
      numero_comprobante: 'POS-2026-0001',
      total: 140000,
      metodo_de_pago: 'EFECTIVO',
      detalle_venta: {
        create: [
          {
            idInventario: inv1.id,
            cantidad: 1,
            precio_unitario: 140000,
            costo_unitario: inv1.precio_costo,
          },
        ],
      },
    },
  });

  await prisma.puntoVenta.create({
    data: {
      idUsuario: vendedor.id,
      CiCliente: '19.845.120',
      numero_comprobante: 'POS-2026-0002',
      total: 295000,
      metodo_de_pago: 'TRANSFERENCIA',
      detalle_venta: {
        create: [
          {
            idInventario: inv3.id,
            cantidad: 1,
            precio_unitario: 125000,
            costo_unitario: inv3.precio_costo,
          },
          {
            idInventario: inv4.id,
            cantidad: 2,
            precio_unitario: 85000,
            costo_unitario: inv4.precio_costo,
          },
        ],
      },
    },
  });

  // ==========================================
  // 5. CLIENTES WEB Y ÓRDENES (WEB + REDES SOCIALES)
  // ==========================================
  const clienteWeb1 = await prisma.clienteWeb.upsert({
    where: { correo: 'mateo.rodriguez@correo.com' },
    update: { password: hashedPassword },
    create: {
      nombre: 'Mateo Rodríguez',
      correo: 'mateo.rodriguez@correo.com',
      telefono: '3104567890',
      password: hashedPassword,
    },
  });

  const clienteWeb2 = await prisma.clienteWeb.upsert({
    where: { correo: 'valentina.lopez@correo.com' },
    update: { password: hashedPassword },
    create: {
      nombre: 'Valentina López',
      correo: 'valentina.lopez@correo.com',
      telefono: '3209876543',
      password: hashedPassword,
    },
  });

  await prisma.ventaWeb.create({
    data: {
      origen: 'WEB',
      idClienteWeb: clienteWeb1.id,
      idUsuario: vendedor.id,
      numero_ticket: 'WEB-2026-0001',
      estado: 'EN_CAMINO',
      nombre_envio: 'Mateo Rodríguez',
      telefono_envio: '3104567890',
      direccion_envio: 'Calle 85 # 15-20, Apto 402, Bogotá',
      referencias_envio: 'Edificio ladrillo a la vista, dejar en portería',
      total: 140000,
      detalle_venta: {
        create: [
          {
            idInventario: inv2.id,
            cantidad: 1,
            precio_unitario: 140000,
            costo_unitario: inv2.precio_costo,
          },
        ],
      },
      historial_envios: {
        create: [
          {
            estado: 'PENDIENTE',
            comentario: 'Pedido generado desde la tienda web',
          },
          {
            idUsuario: vendedor.id,
            estado: 'PAGADO',
            comentario: 'Pago confirmado por pasarela',
          },
          {
            idUsuario: vendedor.id,
            estado: 'EN_CAMINO',
            comentario: 'Despachado con guía Interrapidísimo #7000984512',
          },
        ],
      },
    },
  });

  await prisma.ventaWeb.create({
    data: {
      origen: 'WEB',
      idClienteWeb: clienteWeb2.id,
      idUsuario: admin.id,
      numero_ticket: 'WEB-2026-0003',
      estado: 'PAGADO',
      nombre_envio: 'Valentina López',
      telefono_envio: '3209876543',
      direccion_envio: 'Carrera 43A # 10-50, El Poblado, Medellín',
      referencias_envio: 'Frente al parque principal, torre B',
      total: 250000,
      detalle_venta: {
        create: [
          {
            idInventario: inv3.id,
            cantidad: 2,
            precio_unitario: 125000,
            costo_unitario: inv3.precio_costo,
          },
        ],
      },
      historial_envios: {
        create: [
          {
            estado: 'PENDIENTE',
            comentario: 'Pedido generado desde la tienda web',
          },
          {
            idUsuario: admin.id,
            estado: 'PAGADO',
            comentario: 'Transferencia verificada',
          },
        ],
      },
    },
  });

    await prisma.ventaWeb.create({
    data: {
      origen: 'WEB',
      idClienteWeb: clienteWeb2.id,
      idUsuario: admin.id,
      numero_ticket: 'WEB-2026-0002',
      estado: 'PAGADO',
      nombre_envio: 'Valentina López',
      telefono_envio: '3209876543',
      direccion_envio: 'Carrera 43A # 10-50, El Poblado, Medellín',
      referencias_envio: 'Frente al parque principal, torre B',
      total: 250000,
      detalle_venta: {
        create: [
          {
            idInventario: inv3.id,
            cantidad: 2,
            precio_unitario: 125000,
            costo_unitario: inv3.precio_costo,
          },
        ],
      },
      historial_envios: {
        create: [
          {
            estado: 'PENDIENTE',
            comentario: 'Pedido generado desde la tienda web',
          },
          {
            idUsuario: admin.id,
            estado: 'PAGADO',
            comentario: 'Pago confirmado por transferencia',
          },
        ],
      },
    },
  });

  console.log('¡Datos inyectados con éxito!');
}

main()
  .catch((e) => {
    console.error('Error al ejecutar el semillero:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
