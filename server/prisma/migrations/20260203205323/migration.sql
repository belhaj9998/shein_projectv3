/*
  Warnings:

  - Added the required column `address` to the `Shipment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Shipment" ADD COLUMN     "address" TEXT NOT NULL,
ADD COLUMN     "weight" INTEGER;
