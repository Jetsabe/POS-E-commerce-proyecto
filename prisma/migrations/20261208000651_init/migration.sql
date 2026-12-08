-- CreateEnum
CREATE TYPE "EstadoDeEnvio" AS ENUM ('PENDIENTE', 'PAGADO', 'EN_CAMINO', 'ENTREGADO', 'CANCELADO');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'CAJERO', 'VENDEDOR');

-- CreateEnum
CREATE TYPE "Categoria" AS ENUM ('SUDADERA', 'PANTALON_HOMBRE', 'PANTALON_MUJER', 'SHORT_HOMBRE', 'LICRA_MUJER', 'SUDADERA_Y_PANTALON', 'SUDADERA_Y_SHORT', 'SUDADERA_Y_LICRA');

-- CreateEnum
CREATE TYPE "Resolucion" AS ENUM ('PENDIENTE', 'CAMBIO', 'RECHAZADO');

-- CreateEnum
CREATE TYPE "Talla" AS ENUM ('S', 'M', 'L', 'XL', 'UNICA');

-- CreateEnum
CREATE TYPE "ColorDisponible" AS ENUM ('NEGRO', 'MARRON', 'GRIS');

-- CreateTable
CREATE TABLE "catalogo" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "categoria" "Categoria" NOT NULL,
    "material" TEXT NOT NULL,
    "precio" DECIMAL(65,30) NOT NULL,

    CONSTRAINT "catalogo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "inventario" (
    "id" SERIAL NOT NULL,
    "id_catalogo" INTEGER NOT NULL,
    "sku" TEXT NOT NULL,
    "talla" "Talla" NOT NULL,
    "color" "ColorDisponible" NOT NULL,
    "cant_disponible" INTEGER NOT NULL,
    "proveedor" TEXT NOT NULL,
    "precio_costo" DECIMAL(65,30) NOT NULL,

    CONSTRAINT "inventario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "usuario" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "password" TEXT NOT NULL DEFAULT '123456',
    "role" "Role" NOT NULL DEFAULT 'VENDEDOR',

    CONSTRAINT "usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "punto_venta" (
    "id" SERIAL NOT NULL,
    "fechaYhora" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_usuario" INTEGER NOT NULL,
    "CiCliente" TEXT NOT NULL,
    "total" DECIMAL(65,30) NOT NULL,
    "metodo_de_pago" TEXT NOT NULL,

    CONSTRAINT "punto_venta_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "estado_caja" (
    "id" SERIAL NOT NULL,
    "id_usuario" INTEGER NOT NULL,
    "fechaYhoraApertura" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "montoApertura" DECIMAL(65,30) NOT NULL,
    "fechaYhoraCierre" TIMESTAMP(3),
    "montoCierre" DECIMAL(65,30),

    CONSTRAINT "estado_caja_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comprobanteInterno" (
    "id" SERIAL NOT NULL,
    "horaYfecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_usuario" INTEGER NOT NULL,
    "id_punto_venta" INTEGER NOT NULL,
    "numero_comprobante" TEXT NOT NULL,

    CONSTRAINT "comprobanteInterno_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clienteWeb" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "password" TEXT NOT NULL DEFAULT '123456',

    CONSTRAINT "clienteWeb_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ventaWeb" (
    "id" SERIAL NOT NULL,
    "id_cliente_web" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,

    CONSTRAINT "ventaWeb_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ticketCompra" (
    "id" SERIAL NOT NULL,
    "id_venta_web" INTEGER NOT NULL,
    "telefono_cliente" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,

    CONSTRAINT "ticketCompra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gestionOrden" (
    "id" SERIAL NOT NULL,
    "id_usuario" INTEGER NOT NULL,
    "id_ticket_compra" INTEGER NOT NULL,
    "estado" "EstadoDeEnvio" NOT NULL DEFAULT 'PENDIENTE',

    CONSTRAINT "gestionOrden_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "detalleVenta" (
    "id" SERIAL NOT NULL,
    "id_punto_venta" INTEGER,
    "id_venta_web" INTEGER,
    "id_inventario" INTEGER NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "precio_unitario" DECIMAL(65,30) NOT NULL,

    CONSTRAINT "detalleVenta_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "garantia" (
    "id" SERIAL NOT NULL,
    "id_detalle_venta" INTEGER NOT NULL,
    "fecha_reclamo" TIMESTAMP(3) NOT NULL,
    "motivo" TEXT NOT NULL,
    "resolucion" "Resolucion" NOT NULL DEFAULT 'PENDIENTE',

    CONSTRAINT "garantia_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "inventario_sku_key" ON "inventario"("sku");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_correo_key" ON "usuario"("correo");

-- CreateIndex
CREATE UNIQUE INDEX "comprobanteInterno_id_punto_venta_key" ON "comprobanteInterno"("id_punto_venta");

-- CreateIndex
CREATE UNIQUE INDEX "comprobanteInterno_numero_comprobante_key" ON "comprobanteInterno"("numero_comprobante");

-- CreateIndex
CREATE UNIQUE INDEX "clienteWeb_correo_key" ON "clienteWeb"("correo");

-- CreateIndex
CREATE UNIQUE INDEX "ticketCompra_id_venta_web_key" ON "ticketCompra"("id_venta_web");

-- CreateIndex
CREATE UNIQUE INDEX "gestionOrden_id_ticket_compra_key" ON "gestionOrden"("id_ticket_compra");

-- AddForeignKey
ALTER TABLE "inventario" ADD CONSTRAINT "inventario_id_catalogo_fkey" FOREIGN KEY ("id_catalogo") REFERENCES "catalogo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "punto_venta" ADD CONSTRAINT "punto_venta_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estado_caja" ADD CONSTRAINT "estado_caja_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comprobanteInterno" ADD CONSTRAINT "comprobanteInterno_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comprobanteInterno" ADD CONSTRAINT "comprobanteInterno_id_punto_venta_fkey" FOREIGN KEY ("id_punto_venta") REFERENCES "punto_venta"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ventaWeb" ADD CONSTRAINT "ventaWeb_id_cliente_web_fkey" FOREIGN KEY ("id_cliente_web") REFERENCES "clienteWeb"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ticketCompra" ADD CONSTRAINT "ticketCompra_id_venta_web_fkey" FOREIGN KEY ("id_venta_web") REFERENCES "ventaWeb"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gestionOrden" ADD CONSTRAINT "gestionOrden_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gestionOrden" ADD CONSTRAINT "gestionOrden_id_ticket_compra_fkey" FOREIGN KEY ("id_ticket_compra") REFERENCES "ticketCompra"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detalleVenta" ADD CONSTRAINT "detalleVenta_id_punto_venta_fkey" FOREIGN KEY ("id_punto_venta") REFERENCES "punto_venta"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detalleVenta" ADD CONSTRAINT "detalleVenta_id_venta_web_fkey" FOREIGN KEY ("id_venta_web") REFERENCES "ventaWeb"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detalleVenta" ADD CONSTRAINT "detalleVenta_id_inventario_fkey" FOREIGN KEY ("id_inventario") REFERENCES "inventario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "garantia" ADD CONSTRAINT "garantia_id_detalle_venta_fkey" FOREIGN KEY ("id_detalle_venta") REFERENCES "detalleVenta"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
