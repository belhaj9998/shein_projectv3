/*
  Warnings:

  - Added the required column `name` to the `Shipment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Shipment" ADD COLUMN     "name" TEXT NOT NULL;
