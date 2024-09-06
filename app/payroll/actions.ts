"use server";
import { db } from "@/db";
import { z } from "zod";
import { ModifyPayrollSchema, PayrollSchema } from "@/models/PayrollRecords";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export const getEmployees = async () => {
  const res = await db.employee.findMany({
    include: {
      EmployeeInfo: true,
    },
  });
  return res;
};

export const getEmployee = async ({ employeeId }: { employeeId: string }) => {
  const res = await db.employee.findUnique({
    where: { id: employeeId },
    include: { EmployeeInfo: true },
  });
  return res;
};

export const getPayrolls = async () => {
  const res = await db.payRoll.findMany({
    include: {
      employee: {
        include: {
          EmployeeInfo: true,
        },
      },
    },
  });
  return res;
};

export const getPayslip = async (id: string) => {
  const res = await db.payRoll.findUnique({ where: { id } });
  return res;
};

export const getPayrollByEmployee = async ({
  employeeId,
}: {
  employeeId: string;
}) => {
  const res = await db.payRoll.findMany({
    where: { employeeId },
    include: {
      employee: {
        include: {
          EmployeeInfo: true,
        },
      },
    },
  });
  return res;
};

export const getPayrollByDate = async (month: number, year: number) => {
  const res = await db.payRoll.findMany({
    where: { AND: [{ month: month }, { year: year }] },
  });
  return res;
};

export const createPayroll = async (data: z.infer<typeof PayrollSchema>) => {
  const res = await db.payRoll.create({ data });
  return res;
};
export const updatePayroll = async (
  obj: z.infer<typeof ModifyPayrollSchema>,
  id: string
) => {
  const res = await db.payRoll.update({ where: { id }, data: obj });
  return res;
};

export const deletePayroll = async (id: string) => {
  const res = await db.payRoll.delete({ where: { id } });
  return res;
};
