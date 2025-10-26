"use server";
import { db } from "@/db";
import { z } from "zod";
import { ModifyPayrollSchema, PayrollSchema } from "@/models/PayrollRecords";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export const getEmployees = async () => {
  try {
    const res = await db.employee.findMany({
      include: {
        EmployeeInfo: true,
      },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const getEmployee = async ({ employeeId }: { employeeId: string }) => {
  try {
    const res = await db.employee.findUnique({
      where: { id: employeeId },
      include: { EmployeeInfo: true },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning null");
    return null;
  }
};

export const getPayrolls = async () => {
  try {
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
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const getPayslip = async (id: string) => {
  try {
    const res = await db.payRoll.findUnique({ where: { id } });
    return res;
  } catch (error) {
    console.log("Database not connected, returning null");
    return null;
  }
};

export const getPayrollByEmployee = async ({
  employeeId,
}: {
  employeeId: string;
}) => {
  try {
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
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const getPayrollByDate = async (month: number, year: number) => {
  try {
    const res = await db.payRoll.findMany({
      where: { AND: [{ month: month }, { year: year }] },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const createPayroll = async (data: z.infer<typeof PayrollSchema>) => {
  try {
    const res = await db.payRoll.create({ data });
    return res;
  } catch (error) {
    console.log("Database not connected");
    throw error;
  }
};
export const updatePayroll = async (
  obj: z.infer<typeof ModifyPayrollSchema>,
  id: string
) => {
  try {
    const res = await db.payRoll.update({ where: { id }, data: obj });
    return res;
  } catch (error) {
    console.log("Database not connected");
    throw error;
  }
};

export const deletePayroll = async (id: string) => {
  try {
    const res = await db.payRoll.delete({ where: { id } });
    return res;
  } catch (error) {
    console.log("Database not connected");
    throw error;
  }
};
