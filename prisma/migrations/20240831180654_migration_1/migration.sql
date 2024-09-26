CREATE OR REPLACE FUNCTION generate_custom_id(prefix text, start_value smallint, padding_length smallint) RETURNS text AS $$
DECLARE
    new_value smallint;
    formatted_id text;
BEGIN
    SELECT max(CAST(SUBSTRING(id, length(prefix) + 1) AS smallint)) INTO new_value FROM "Employee"; -- Change "Product" to the actual table name

    IF new_value IS NULL THEN
        new_value := start_value;
    ELSE
        new_value := new_value + 1;
    END IF;

    formatted_id := prefix || lpad(new_value::text, padding_length, '0');

    RETURN formatted_id;
END;
$$ LANGUAGE PLPGSQL VOLATILE;

CREATE OR REPLACE FUNCTION generate_custom_id(prefix text, start_value smallint, padding_length smallint) RETURNS text AS $$
DECLARE
    new_value smallint;
    formatted_id text;
BEGIN
    SELECT max(CAST(SUBSTRING(id, length(prefix) + 1) AS smallint)) INTO new_value FROM "Applicant"; -- Change "Product" to the actual table name

    IF new_value IS NULL THEN
        new_value := start_value;
    ELSE
        new_value := new_value + 1;
    END IF;

    formatted_id := prefix || lpad(new_value::text, padding_length, '0');

    RETURN formatted_id;
END;
$$ LANGUAGE PLPGSQL VOLATILE;

-- CreateEnum
CREATE TYPE "Activity" AS ENUM ('documentation', 'encoding', 'designing', 'meeting', 'developing', 'testing', 'pm', 'optimizing', 'researching', 'training');

-- CreateEnum
CREATE TYPE "ProjectsAbbr" AS ENUM ('non', 'seed', 'cmareq', 'wdb', 'msf', 'bl', 'csllc', 'code', 'monshaat', 'tomoh', 'ntdp', 'sft', 'msh', 'hrdf', 'leap2024', 'wupg', 'dfs2024', 'utc', 'if2024', 'wbd', 'bbm', 'drcb', 'bad', 'pb', 'ruc', 'dcsm', 'psmc', 'tscu', 'wtm', 'acm', 'hris', 'webseo', 'implds');

-- CreateEnum
CREATE TYPE "PayRates" AS ENUM ('Monthly', 'Daily');

-- CreateEnum
CREATE TYPE "Title" AS ENUM ('Mr', 'Mrs', 'Ms');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('Male', 'Female');

-- CreateEnum
CREATE TYPE "MaritalStatus" AS ENUM ('Single', 'Married', 'Widowed', 'Divorced');

-- CreateEnum
CREATE TYPE "Religion" AS ENUM ('Islam', 'Christianity', 'Judaism');

-- CreateEnum
CREATE TYPE "Relation" AS ENUM ('Father', 'Mother', 'Friend', 'Relative', 'Brother', 'Sister', 'Wife', 'Husband', 'Son', 'Daughter');

-- CreateEnum
CREATE TYPE "Department" AS ENUM ('Data_Science', 'HR', 'Marketing', 'Development', 'Research');

-- CreateEnum
CREATE TYPE "EmployeeStatus" AS ENUM ('fulltime', 'parttime', 'contractor', 'intern');

-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('initiation', 'progress', 'inactive', 'completed');

-- CreateTable
CREATE TABLE "Employee" (
    "id" TEXT NOT NULL DEFAULT generate_custom_id('SK'::text, 1::smallint, 7::smallint),
    "hiredDate" TIMESTAMP(3) NOT NULL,
    "payRate" DOUBLE PRECISION NOT NULL DEFAULT 400,
    "payFrequency" "PayRates" NOT NULL DEFAULT 'Monthly',
    "status" "EmployeeStatus" NOT NULL DEFAULT 'fulltime',
    "jobTitle" TEXT NOT NULL,
    "department" "Department" NOT NULL,
    "name" TEXT NOT NULL,
    "workEmail" TEXT NOT NULL,

    CONSTRAINT "Employee_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Project" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "status" "ProjectStatus" NOT NULL,
    "abbreviation" "ProjectsAbbr",

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TimeRecord" (
    "id" TEXT NOT NULL,
    "incremental" SERIAL NOT NULL,
    "employeeId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "activity" "Activity" NOT NULL,
    "projectId" TEXT NOT NULL,
    "hours" DOUBLE PRECISION NOT NULL,
    "details" TEXT NOT NULL,
    "startTime" TIMESTAMP(3),
    "endTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TimeRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PayRoll" (
    "id" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "salary" DOUBLE PRECISION NOT NULL,
    "hours" DOUBLE PRECISION,
    "days" INTEGER,
    "advances" DOUBLE PRECISION,
    "remaining" DOUBLE PRECISION,
    "otherDeductions" DOUBLE PRECISION,
    "overtime" DOUBLE PRECISION,
    "gosi" DOUBLE PRECISION,
    "accumulatedCost" DOUBLE PRECISION,
    "committedEquity" DOUBLE PRECISION,
    "vestedEquity" DOUBLE PRECISION,
    "month" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,

    CONSTRAINT "PayRoll_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmployeeInfo" (
    "id" TEXT NOT NULL,
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "gender" "Gender" NOT NULL,
    "age" INTEGER NOT NULL,
    "email" TEXT NOT NULL,
    "mobile" TEXT NOT NULL,
    "localAddress" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "sss" TEXT,
    "hdmf" TEXT,
    "religion" "Religion" NOT NULL,
    "passportNumber" TEXT NOT NULL,
    "passportExpiry" TIMESTAMP(3) NOT NULL,
    "martialStatus" "MaritalStatus" NOT NULL,
    "nationalId" TEXT NOT NULL,
    "nationality" TEXT NOT NULL,
    "bankName" TEXT NOT NULL,
    "bankAccount" TEXT NOT NULL,
    "postalCode" TEXT NOT NULL,
    "phic" TEXT,
    "country" TEXT NOT NULL,
    "tin" TEXT,
    "employeeId" TEXT NOT NULL,

    CONSTRAINT "EmployeeInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmergencyContact" (
    "id" TEXT NOT NULL,
    "surname" TEXT NOT NULL,
    "firstname" TEXT NOT NULL,
    "mobile" TEXT NOT NULL,
    "relation" "Relation" NOT NULL,
    "employeeId" TEXT NOT NULL,

    CONSTRAINT "EmergencyContact_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "EmployeeInfo_employeeId_key" ON "EmployeeInfo"("employeeId");

-- CreateIndex
CREATE UNIQUE INDEX "EmergencyContact_employeeId_key" ON "EmergencyContact"("employeeId");

-- AddForeignKey
ALTER TABLE "TimeRecord" ADD CONSTRAINT "TimeRecord_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TimeRecord" ADD CONSTRAINT "TimeRecord_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayRoll" ADD CONSTRAINT "PayRoll_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmployeeInfo" ADD CONSTRAINT "EmployeeInfo_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmergencyContact" ADD CONSTRAINT "EmergencyContact_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
