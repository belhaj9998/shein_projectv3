/*
  Warnings:

  - You are about to drop the column `name` on the `Shipment` table. All the data in the column will be lost.
  - Added the required column `customerName` to the `Shipment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `exist` to the `Shipment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Shipment" DROP COLUMN "name",
ADD COLUMN     "customerName" TEXT NOT NULL,
ADD COLUMN     "exist" BOOLEAN NOT NULL;
