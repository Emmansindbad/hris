/*
  Warnings:

  - You are about to drop the column `incremental` on the `TimeRecord` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Employee" ALTER COLUMN "id" SET DEFAULT generate_custom_id('S'::text, 1::smallint, 7::smallint);

-- AlterTable
ALTER TABLE "TimeRecord" DROP COLUMN "incremental";
