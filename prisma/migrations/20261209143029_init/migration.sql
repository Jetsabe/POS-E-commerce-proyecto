/*
  Warnings:

  - The values [CAMBIO] on the enum `Resolucion` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `direccion` on the `ventaWeb` table. All the data in the column will be lost.
  - You are about to drop the column `nombre` on the `ventaWeb` table. All the data in the column will be lost.
  - You are about to drop the `comprobanteInterno` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `gestionOrden` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ticketCompra` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[numero_comprobante]` on the table `punto_venta` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[numero_ticket]` on the table `ventaWeb` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `costo_unitario` to the `detalleVenta` table without a default value. This is not possible if the table is not empty.
  - Added the required column `numero_comprobante` to the `punto_venta` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `metodo_de_pago` on the `punto_venta` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `direccion_envio` to the `ventaWeb` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nombre_envio` to the `ventaWeb` table without a default value. This is not possible if the table is not empty.
  - Added the required column `telefono_envio` to the `ventaWeb` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total` to the `ventaWeb` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "OrigenVenta" AS ENUM ('WEB', 'REDES_SOCIALES');

-- CreateEnum
CREATE TYPE "MetodoPago" AS ENUM ('EFECTIVO', 'TARJETA', 'TRANSFERENCIA');

-- CreateEnum
CREATE TYPE "Sesion" AS ENUM ('ABIERTO', 'CERRADO');

-- AlterEnum
BEGIN;
CREATE TYPE "Resolucion_new" AS ENUM ('PENDIENTE', 'APROBADO', 'RECHAZADO');
ALTER TABLE "public"."garantia" ALTER COLUMN "resolucion" DROP DEFAULT;
ALTER TABLE "garantia" ALTER COLUMN "resolucion" TYPE "Resolucion_new" USING ("resolucion"::text::"Resolucion_new");
ALTER TYPE "Resolucion" RENAME TO "Resolucion_old";
ALTER TYPE "Resolucion_new" RENAME TO "Resolucion";
DROP TYPE "public"."Resolucion_old";
ALTER TABLE "garantia" ALTER COLUMN "resolucion" SET DEFAULT 'PENDIENTE';
COMMIT;

-- DropForeignKey
ALTER TABLE "comprobanteInterno" DROP CONSTRAINT "comprobanteInterno_id_punto_venta_fkey";

-- DropForeignKey
ALTER TABLE "comprobanteInterno" DROP CONSTRAINT "comprobanteInterno_id_usuario_fkey";

-- DropForeignKey
ALTER TABLE "gestionOrden" DROP CONSTRAINT "gestionOrden_id_ticket_compra_fkey";

-- DropForeignKey
ALTER TABLE "gestionOrden" DROP CONSTRAINT "gestionOrden_id_usuario_fkey";

-- DropForeignKey
ALTER TABLE "ticketCompra" DROP CONSTRAINT "ticketCompra_id_venta_web_fkey";

-- DropForeignKey
ALTER TABLE "ventaWeb" DROP CONSTRAINT "ventaWeb_id_cliente_web_fkey";

-- AlterTable
ALTER TABLE "detalleVenta" ADD COLUMN     "costo_unitario" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "estado_caja" ADD COLUMN     "estado" "Sesion" NOT NULL DEFAULT 'ABIERTO',
ADD COLUMN     "montoSistema" INTEGER;

-- AlterTable
ALTER TABLE "garantia" ADD COLUMN     "fecha_resolucion" TIMESTAMP(3),
ADD COLUMN     "id_usuario" INTEGER,
ADD COLUMN     "observacion" TEXT,
ALTER COLUMN "fecha_reclamo" SET DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "punto_venta" ADD COLUMN     "numero_comprobante" TEXT NOT NULL,
DROP COLUMN "metodo_de_pago",
ADD COLUMN     "metodo_de_pago" "MetodoPago" NOT NULL;

-- AlterTable
ALTER TABLE "ventaWeb" DROP COLUMN "direccion",
DROP COLUMN "nombre",
ADD COLUMN     "direccion_envio" TEXT NOT NULL,
ADD COLUMN     "estado" "EstadoDeEnvio" NOT NULL DEFAULT 'PENDIENTE',
ADD COLUMN     "fechaYhora" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "id_usuario" INTEGER,
ADD COLUMN     "nombre_envio" TEXT NOT NULL,
ADD COLUMN     "numero_ticket" TEXT,
ADD COLUMN     "origen" TEXT NOT NULL DEFAULT 'WEB',
ADD COLUMN     "referencias_envio" TEXT,
ADD COLUMN     "telefono_envio" TEXT NOT NULL,
ADD COLUMN     "total" INTEGER NOT NULL,
ALTER COLUMN "id_cliente_web" DROP NOT NULL;

-- DropTable
DROP TABLE "comprobanteInterno";

-- DropTable
DROP TABLE "gestionOrden";

-- DropTable
DROP TABLE "ticketCompra";

-- CreateTable
CREATE TABLE "historial_estado_envio" (
    "id" SERIAL NOT NULL,
    "id_venta_web" INTEGER NOT NULL,
    "id_usuario" INTEGER,
    "estado" "EstadoDeEnvio" NOT NULL,
    "fechaYhora" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "comentario" TEXT,

    CONSTRAINT "historial_estado_envio_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "punto_venta_numero_comprobante_key" ON "punto_venta"("numero_comprobante");

-- CreateIndex
CREATE UNIQUE INDEX "ventaWeb_numero_ticket_key" ON "ventaWeb"("numero_ticket");

-- AddForeignKey
ALTER TABLE "ventaWeb" ADD CONSTRAINT "ventaWeb_id_cliente_web_fkey" FOREIGN KEY ("id_cliente_web") REFERENCES "clienteWeb"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ventaWeb" ADD CONSTRAINT "ventaWeb_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "historial_estado_envio" ADD CONSTRAINT "historial_estado_envio_id_venta_web_fkey" FOREIGN KEY ("id_venta_web") REFERENCES "ventaWeb"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "historial_estado_envio" ADD CONSTRAINT "historial_estado_envio_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "garantia" ADD CONSTRAINT "garantia_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;
