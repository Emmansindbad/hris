-- AlterTable
ALTER TABLE "Employee" ALTER COLUMN "id" SET DEFAULT generate_custom_id('SK'::text, 1::smallint, 7::smallint);
