"use server";

import { db } from "@/db";
import { z } from "zod";
import RecordSchema from "./record";

export const addRecord = async ({
  record,
}: {
  record: z.infer<typeof RecordSchema>;
}) => {
  const res = db.timeRecord.create({
    data: {
      employeeId: record.employeeId,
      project: record.project,
      activity: record.activity,
      hours: record.hours + record.minutes! / 60,
      date: record.date!,
      details: record.details!,
    },
  });
  return res;
};

export const getRecords = async () => {
  const res = await db.timeRecord.findMany({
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

export const getRecord = async ({ id }: { id: string }) => {
  const res = await db.timeRecord.findUnique({
    where: { id: id },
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
export const getEmpRecords = async ({ employeeId }: { employeeId: string }) => {
  const res = await db.timeRecord.findMany({
    where: { employeeId: employeeId },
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

export const getEmployeeRecords = async ({
  employeeId,
}: {
  employeeId: string;
}) => {
  const res = await db.employee.findUnique({
    where: { id: employeeId },
    include: {
      TimeRecord: true,
      EmployeeInfo: true,
    },
  });
  return res;
};
export const getRecordsByProject = async () => {
  const res = await db.timeRecord.groupBy({
    by: ["project"],
    _sum: {
      hours: true,
    },
  });
  return res;
};

export const getRecordsByActivity = async () => {
  const res = await db.timeRecord.groupBy({
    by: ["activity"],
    _sum: {
      hours: true,
    },
  });
  return res;
};
