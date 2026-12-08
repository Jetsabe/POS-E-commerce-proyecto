/*
  Warnings:

  - You are about to alter the column `precio` on the `catalogo` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Integer`.
  - You are about to alter the column `precio_unitario` on the `detalleVenta` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Integer`.
  - You are about to alter the column `montoApertura` on the `estado_caja` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Integer`.
  - You are about to alter the column `montoCierre` on the `estado_caja` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Integer`.
  - You are about to alter the column `precio_costo` on the `inventario` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Integer`.
  - You are about to alter the column `total` on the `punto_venta` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Integer`.

*/
-- AlterTable
ALTER TABLE "catalogo" ALTER COLUMN "precio" SET DATA TYPE INTEGER;

-- AlterTable
ALTER TABLE "detalleVenta" ALTER COLUMN "precio_unitario" SET DATA TYPE INTEGER;

-- AlterTable
ALTER TABLE "estado_caja" ALTER COLUMN "montoApertura" SET DATA TYPE INTEGER,
ALTER COLUMN "montoCierre" SET DATA TYPE INTEGER;

-- AlterTable
ALTER TABLE "inventario" ALTER COLUMN "precio_costo" SET DATA TYPE INTEGER;

-- AlterTable
ALTER TABLE "punto_venta" ALTER COLUMN "total" SET DATA TYPE INTEGER;
