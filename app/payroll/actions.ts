"use server";
import { db } from "@/db";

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

export const createPayroll = async (data: any) => {
  const res = await db.payRoll.create({ data });
  return res;
};
export const updatePayroll = async (id: string, data: any) => {
  const res = await db.payRoll.update({ where: { id }, data });
  return res;
};

export const deletePayroll = async (id: string) => {
  const res = await db.payRoll.delete({ where: { id } });
  return res;
};
