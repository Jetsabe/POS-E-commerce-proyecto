import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Iniciando inyección de datos...');


  const admin = await prisma.usuario.upsert({
    where: { correo: 'admin@deportes.com' },
    update: {},
    create: {
      nombre: 'Laura Gómez',
      correo: 'admin@deportes.com',
      password: 'password123',
      role: 'ADMIN',
    },
  });

  const cajero = await prisma.usuario.upsert({
    where: { correo: 'cajero@deportes.com' },
    update: {},
    create: {
      nombre: 'Andrés Morales',
      correo: 'cajero@deportes.com',
      password: 'password123',
      role: 'CAJERO',
    },
  });

  const vendedor = await prisma.usuario.upsert({
    where: { correo: 'vendedor@deportes.com' },
    update: {},
    create: {
      nombre: 'Sofía Castro',
      correo: 'vendedor@deportes.com',
      password: 'password123',
      role: 'VENDEDOR',
    },
  });

  
  await prisma.estadoCaja.createMany({
    data: [
      {
        idUsuario: cajero.id,
        fechaYhoraApertura: new Date('2026-12-06T08:00:00Z'),
        montoApertura: 200000,
        fechaYhoraCierre: new Date('2026-12-06T18:00:00Z'),
        montoCierre: 680000,
      },
      {
        idUsuario: cajero.id,
        fechaYhoraApertura: new Date('2026-12-07T08:00:00Z'),
        montoApertura: 250000,
        fechaYhoraCierre: null,
        montoCierre: null,
      },
    ],
  });

  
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

  
  const ventaPresencial1 = await prisma.puntoVenta.create({
    data: {
      idUsuario: cajero.id,
      CiCliente: '1018456789',
      total: 140000,
      metodo_de_pago: 'Efectivo',
      detalle_venta: {
        create: [
          {
            idInventario: inv1.id,
            cantidad: 1,
            precio_unitario: 140000,
          },
        ],
      },
      comprobante_interno: {
        create: {
          idUsuario: cajero.id,
          numero_comprobante: 'CI-2026-0001',
        },
      },
    },
    include: { detalle_venta: true },
  });

  await prisma.puntoVenta.create({
    data: {
      idUsuario: vendedor.id,
      CiCliente: '52987654',
      total: 295000,
      metodo_de_pago: 'Nequi / Transferencia',
      detalle_venta: {
        create: [
          {
            idInventario: inv3.id,
            cantidad: 1,
            precio_unitario: 125000,
          },
          {
            idInventario: inv4.id,
            cantidad: 2,
            precio_unitario: 85000,
          },
        ],
      },
      comprobante_interno: {
        create: {
          idUsuario: vendedor.id,
          numero_comprobante: 'CI-2026-0002',
        },
      },
    },
  });

  
  const clienteWeb1 = await prisma.clienteWeb.upsert({
    where: { correo: 'mateo.rodriguez@correo.com' },
    update: {},
    create: {
      nombre: 'Mateo Rodríguez',
      correo: 'mateo.rodriguez@correo.com',
      telefono: '3104567890',
      password: 'password123',
    },
  });

  const clienteWeb2 = await prisma.clienteWeb.upsert({
    where: { correo: 'valentina.lopez@correo.com' },
    update: {},
    create: {
      nombre: 'Valentina López',
      correo: 'valentina.lopez@correo.com',
      telefono: '3209876543',
      password: 'password123',
    },
  });

  
  const ventaWeb1 = await prisma.ventaWeb.create({
    data: {
      idClienteWeb: clienteWeb1.id,
      nombre: 'Mateo Rodríguez',
      direccion: 'Calle 85 # 15-20, Apto 402, Bogotá',
      detalle_venta: {
        create: [
          {
            idInventario: inv2.id,
            cantidad: 1,
            precio_unitario: 140000,
          },
        ],
      },
      ticket_compra: {
        create: {
          telefono_cliente: '3104567890',
          nombre: 'Mateo Rodríguez',
          direccion: 'Calle 85 # 15-20, Apto 402, Bogotá',
          gestion_orden: {
            create: {
              idUsuario: vendedor.id,
              estado: 'EN_CAMINO',
            },
          },
        },
      },
    },
    include: { detalle_venta: true },
  });

  await prisma.ventaWeb.create({
    data: {
      idClienteWeb: clienteWeb2.id,
      nombre: 'Valentina López',
      direccion: 'Carrera 43A # 10-50, El Poblado, Medellín',
      detalle_venta: {
        create: [
          {
            idInventario: inv3.id,
            cantidad: 2,
            precio_unitario: 125000,
          },
        ],
      },
      ticket_compra: {
        create: {
          telefono_cliente: '3209876543',
          nombre: 'Valentina López',
          direccion: 'Carrera 43A # 10-50, El Poblado, Medellín',
          gestion_orden: {
            create: {
              idUsuario: admin.id,
              estado: 'PAGADO',
            },
          },
        },
      },
    },
  });

  
  await prisma.garantia.createMany({
    data: [
      {
        idDetalleVenta: ventaPresencial1.detalle_venta[0].id,
        fecha_reclamo: new Date('2026-12-07T10:30:00Z'),
        motivo: 'Defecto en la costura de la manga izquierda',
        resolucion: 'CAMBIO',
      },
      {
        idDetalleVenta: ventaWeb1.detalle_venta[0].id,
        fecha_reclamo: new Date('2026-12-07T14:15:00Z'),
        motivo: 'El cliente solicita cambio de talla por error al pedir',
        resolucion: 'PENDIENTE',
      },
    ],
  });

  console.log('¡Datos inyectados correctamente!');
}

main()
  .catch((e) => {
    console.error('Error ejecutando el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });