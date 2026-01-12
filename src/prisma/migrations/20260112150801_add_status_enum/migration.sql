/*
  Warnings:

  - Added the required column `status` to the `Bookings` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "status" AS ENUM ('booked', 'completed', 'cancelled');

-- AlterTable
ALTER TABLE "Bookings" ADD COLUMN     "status" "status" NOT NULL;
