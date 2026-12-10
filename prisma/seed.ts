import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Iniciando limpieza y reinicio de IDs a 1...');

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

  // ==========================================
  // 1. USUARIOS POR ROL (EMPLEADOS)
  // ==========================================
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

  // ==========================================
  // 2. CLIENTES WEB
  // ==========================================
  const cliente1 = await prisma.clienteWeb.create({
    data: {
      nombre: 'Carlos Mendoza',
      correo: 'carlos.cliente@gmail.com',
      telefono: '3001234567',
      password: hashedPassword,
      activo: true,
    },
  });

  const cliente2 = await prisma.clienteWeb.create({
    data: {
      nombre: 'Valentina Ríos',
      correo: 'valentina.rios@gmail.com',
      telefono: '3109876543',
      password: hashedPassword,
      activo: true,
    },
  });

  // ==========================================
  // 3. ESTADO DE CAJA (CERRADA Y ABIERTA)
  // ==========================================
  await prisma.estadoCaja.createMany({
    data: [
      {
        idUsuario: cajero.id,
        fechaYhoraApertura: new Date('2026-12-08T08:00:00Z'),
        montoApertura: 100000,
        fechaYhoraCierre: new Date('2026-12-08T18:00:00Z'),
        montoSistema: 250000,
        montoCierre: 250000,
        estado: 'CERRADO',
      },
      {
        idUsuario: cajero.id,
        fechaYhoraApertura: new Date('2026-12-10T08:00:00Z'),
        montoApertura: 100000,
        fechaYhoraCierre: null,
        montoSistema: null,
        montoCierre: null,
        estado: 'ABIERTO',
      },
    ],
  });

  // ==========================================
  // 4. CATÁLOGO (CUBRIENDO DISTINTAS CATEGORÍAS)
  // ==========================================
  const prodSudadera = await prisma.catalogo.create({
    data: {
      nombre: 'Sudadera Térmica Pro',
      categoria: 'SUDADERA',
      material: 'Algodón Perchado 80% / Poliéster 20%',
      precio: 95000,
    },
  });

  const prodPantalonH = await prisma.catalogo.create({
    data: {
      nombre: 'Pantalón Jogger Training Hombre',
      categoria: 'PANTALON_HOMBRE',
      material: 'Poliéster Elástico',
      precio: 85000,
    },
  });

  const prodLicraM = await prisma.catalogo.create({
    data: {
      nombre: 'Licra Deportiva Compresión Mujer',
      categoria: 'LICRA_MUJER',
      material: 'Nylon / Spandex',
      precio: 75000,
    },
  });

  const prodShortH = await prisma.catalogo.create({
    data: {
      nombre: 'Short Running Ligero',
      categoria: 'SHORT_HOMBRE',
      material: 'Microfibra Dry-Fit',
      precio: 55000,
    },
  });

  const prodConjuntoM = await prisma.catalogo.create({
    data: {
      nombre: 'Conjunto Sudadera y Pantalón Mujer',
      categoria: 'SUDADERA_Y_PANTALON',
      material: 'Algodón Franela',
      precio: 165000,
    },
  });

  // ==========================================
  // 5. INVENTARIO POR TALLA Y COLOR (IDs 1 al 8)
  // ==========================================
  const inv1 = await prisma.inventario.create({
    data: {
      idCatalogo: prodSudadera.id,
      sku: 'SUD-NEG-M-001',
      talla: 'M',
      color: 'NEGRO',
      cant_disponible: 25,
      proveedor: 'Textiles Deportivos SAS',
      precio_costo: 45000,
    },
  });

  const inv2 = await prisma.inventario.create({
    data: {
      idCatalogo: prodSudadera.id,
      sku: 'SUD-GRI-L-002',
      talla: 'L',
      color: 'GRIS',
      cant_disponible: 18,
      proveedor: 'Textiles Deportivos SAS',
      precio_costo: 45000,
    },
  });

  const inv3 = await prisma.inventario.create({
    data: {
      idCatalogo: prodPantalonH.id,
      sku: 'PANH-NEG-L-003',
      talla: 'L',
      color: 'NEGRO',
      cant_disponible: 20,
      proveedor: 'Confecciones Fit',
      precio_costo: 40000,
    },
  });

  const inv4 = await prisma.inventario.create({
    data: {
      idCatalogo: prodLicraM.id,
      sku: 'LICM-MAR-S-004',
      talla: 'S',
      color: 'MARRON',
      cant_disponible: 30,
      proveedor: 'Confecciones Fit',
      precio_costo: 32000,
    },
  });

  const inv5 = await prisma.inventario.create({
    data: {
      idCatalogo: prodLicraM.id,
      sku: 'LICM-NEG-M-005',
      talla: 'M',
      color: 'NEGRO',
      cant_disponible: 22,
      proveedor: 'Confecciones Fit',
      precio_costo: 32000,
    },
  });

  const inv6 = await prisma.inventario.create({
    data: {
      idCatalogo: prodShortH.id,
      sku: 'SHOH-GRI-M-006',
      talla: 'M',
      color: 'GRIS',
      cant_disponible: 40,
      proveedor: 'Textiles Deportivos SAS',
      precio_costo: 25000,
    },
  });

  const inv7 = await prisma.inventario.create({
    data: {
      idCatalogo: prodConjuntoM.id,
      sku: 'CONJ-MAR-M-007',
      talla: 'M',
      color: 'MARRON',
      cant_disponible: 12,
      proveedor: 'Moda Sport Colombia',
      precio_costo: 80000,
    },
  });

  const inv8 = await prisma.inventario.create({
    data: {
      idCatalogo: prodConjuntoM.id,
      sku: 'CONJ-NEG-XL-008',
      talla: 'XL',
      color: 'NEGRO',
      cant_disponible: 10,
      proveedor: 'Moda Sport Colombia',
      precio_costo: 80000,
    },
  });

  // ==========================================
  // 6. VENTAS DE PUNTO DE VENTA (POS)
  // ==========================================
  await prisma.puntoVenta.create({
    data: {
      idUsuario: cajero.id,
      CiCliente: '1020304050',
      numero_comprobante: 'POS-2026-0001',
      total: 150000,
      metodo_de_pago: 'EFECTIVO',
      detalle_venta: {
        create: [
          {
            idInventario: inv1.id,
            cantidad: 1,
            precio_unitario: 95000,
            costo_unitario: 45000,
          },
          {
            idInventario: inv6.id,
            cantidad: 1,
            precio_unitario: 55000,
            costo_unitario: 25000,
          },
        ],
      },
    },
  });

  await prisma.puntoVenta.create({
    data: {
      idUsuario: cajero.id,
      CiCliente: '80901020',
      numero_comprobante: 'POS-2026-0002',
      total: 170000,
      metodo_de_pago: 'TARJETA',
      detalle_venta: {
        create: [
          {
            idInventario: inv3.id,
            cantidad: 2,
            precio_unitario: 85000,
            costo_unitario: 40000,
          },
        ],
      },
    },
  });

  // ==========================================
  // 7. PEDIDOS E-COMMERCE EN DISTINTOS ESTADOS
  // ==========================================

  // Pedido 1: ENTREGADO
  const pedidoEntregado = await prisma.ventaWeb.create({
    data: {
      origen: 'WEB',
      idClienteWeb: cliente1.id,
      idUsuario: vendedor.id,
      numero_ticket: 'WEB-2026-0001',
      estado: 'ENTREGADO',
      nombre_envio: 'Carlos Mendoza',
      telefono_envio: '3001234567',
      direccion_envio: 'Calle 85 # 15-20, Apto 402, Bogotá',
      referencias_envio: 'Portería torre 2',
      total: 170000,
      detalle_venta: {
        create: [
          {
            idInventario: inv1.id,
            cantidad: 1,
            precio_unitario: 95000,
            costo_unitario: 45000,
          },
          {
            idInventario: inv4.id,
            cantidad: 1,
            precio_unitario: 75000,
            costo_unitario: 32000,
          },
        ],
      },
      historial_envios: {
        create: [
          { estado: 'PENDIENTE', comentario: 'Pedido recibido desde la tienda web' },
          { idUsuario: vendedor.id, estado: 'PAGADO', comentario: 'Pago verificado' },
          { idUsuario: vendedor.id, estado: 'EN_CAMINO', comentario: 'Despachado con transportadora' },
          { idUsuario: vendedor.id, estado: 'ENTREGADO', comentario: 'Entregado al destinatario' },
        ],
      },
    },
    include: { detalle_venta: true },
  });

  // Pedido 2: EN_CAMINO
  await prisma.ventaWeb.create({
    data: {
      origen: 'WEB',
      idClienteWeb: cliente2.id,
      idUsuario: vendedor.id,
      numero_ticket: 'WEB-2026-0002',
      estado: 'EN_CAMINO',
      nombre_envio: 'Valentina Ríos',
      telefono_envio: '3109876543',
      direccion_envio: 'Carrera 43A # 1-50, Medellín',
      referencias_envio: 'Edificio empresarial, recepción',
      total: 165000,
      detalle_venta: {
        create: [
          {
            idInventario: inv7.id,
            cantidad: 1,
            precio_unitario: 165000,
            costo_unitario: 80000,
          },
        ],
      },
      historial_envios: {
        create: [
          { estado: 'PENDIENTE', comentario: 'Orden creada en checkout web' },
          { idUsuario: vendedor.id, estado: 'PAGADO', comentario: 'Pago aprobado' },
{ idUsuario: vendedor.id, estado: 'EN_CAMINO', comentario: 'Guía generada y paquete en ruta' },
],
},
},
});
// Pedido 3: PAGADO
await prisma.ventaWeb.create({
data: {
origen: 'REDES_SOCIALES',
idUsuario: vendedor.id,
numero_ticket: 'WEB-2026-0003',
estado: 'PAGADO',
nombre_envio: 'Mateo Silva',
telefono_envio: '3154443322',
direccion_envio: 'Av. Pasoancho # 56-10, Cali',
referencias_envio: 'Casa esquinera rejas negras',
total: 150000,
detalle_venta: {
create: [
{
idInventario: inv5.id,
cantidad: 2,
precio_unitario: 75000,
costo_unitario: 32000,
},
],
},
historial_envios: {
create: [
{ idUsuario: vendedor.id, estado: 'PENDIENTE', comentario: 'Pedido registrado por Instagram' },
{ idUsuario: vendedor.id, estado: 'PAGADO', comentario: 'Comprobante de transferencia validado' },
],
},
},
});
// Pedido 4: PENDIENTE
await prisma.ventaWeb.create({
data: {
origen: 'WEB',
idClienteWeb: cliente1.id,
numero_ticket: 'WEB-2026-0004',
estado: 'PENDIENTE',
nombre_envio: 'Carlos Mendoza',
telefono_envio: '3001234567',
direccion_envio: 'Calle 85 # 15-20, Apto 402, Bogotá',
total: 165000,
detalle_venta: {
create: [
{
idInventario: inv8.id,
cantidad: 1,
precio_unitario: 165000,
costo_unitario: 80000,
},
],
},
historial_envios: {
create: [
{ estado: 'PENDIENTE', comentario: 'Esperando confirmación de pago' },
],
},
},
});
// Pedido 5: CANCELADO
await prisma.ventaWeb.create({
data: {
origen: 'WEB',
idClienteWeb: cliente2.id,
idUsuario: admin.id,
numero_ticket: 'WEB-2026-0005',
estado: 'CANCELADO',
nombre_envio: 'Valentina Ríos',
telefono_envio: '3109876543',
direccion_envio: 'Carrera 43A # 1-50, Medellín',
total: 95000,
detalle_venta: {
create: [
{
idInventario: inv2.id,
cantidad: 1,
precio_unitario: 95000,
costo_unitario: 45000,
},
],
},
historial_envios: {
create: [
{ estado: 'PENDIENTE', comentario: 'Pedido creado' },
{ idUsuario: admin.id, estado: 'CANCELADO', comentario: 'Cancelado a solicitud del cliente' },
],
},
},
});
// ==========================================
// 8. GARANTÍA DE EJEMPLO (SOBRE VENTA ENTREGADA)
// ==========================================
await prisma.garantia.create({
data: {
idDetalleVenta: pedidoEntregado.detalle_venta[0].id,
idUsuario: admin.id,
motivo: 'Costura suelta en el bolsillo derecho',
observacion: 'Se aprueba cambio por prenda nueva del mismo SKU',
resolucion: 'APROBADO',
fecha_resolucion: new Date(),
},
});
console.log('Seed completado exitosamente con IDs reiniciados desde 1.');
}
main()
.catch((e) => {
console.error('Error ejecutando el seed:', e);
process.exit(1);
})
.finally(async () => {
await prisma.$disconnect();
});