/*
  Warnings:

  - A unique constraint covering the columns `[barcode]` on the table `Product` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "BeanType" AS ENUM ('ARABICA', 'ROBUSTA', 'BLEND', 'OTHER');

-- CreateEnum
CREATE TYPE "RoastLevel" AS ENUM ('LIGHT', 'MEDIUM', 'MEDIUM_DARK', 'DARK');

-- CreateEnum
CREATE TYPE "ProcessMethod" AS ENUM ('WASHED', 'NATURAL', 'HONEY', 'ANAEROBIC', 'OTHER');

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "acidity" INTEGER,
ADD COLUMN     "barcode" TEXT,
ADD COLUMN     "beanType" "BeanType",
ADD COLUMN     "body" INTEGER,
ADD COLUMN     "costPrice" DECIMAL(10,2),
ADD COLUMN     "lowStockThreshold" INTEGER NOT NULL DEFAULT 5,
ADD COLUMN     "metaDescription" TEXT,
ADD COLUMN     "metaTitle" TEXT,
ADD COLUMN     "originCountry" TEXT,
ADD COLUMN     "originRegion" TEXT,
ADD COLUMN     "processMethod" "ProcessMethod",
ADD COLUMN     "recommendedMethods" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "roastLevel" "RoastLevel",
ADD COLUMN     "tastingNotes" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- CreateIndex
CREATE UNIQUE INDEX "Product_barcode_key" ON "Product"("barcode");
