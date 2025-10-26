"use server";

import { db } from "@/db";
import { z } from "zod";
import { RecordSchema } from "@/models/Record";

export const getProjects = async () => {
  try {
    const res = await db.project.findMany();
    return res;
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const addRecord = async ({
  record,
}: {
  record: z.infer<typeof RecordSchema>;
}) => {
  try {
    const res = db.timeRecord.create({
    data: {
      employeeId: record.employeeId,
      projectId: record.project,
      activity: record.activity,
      hours: parseInt(record.hours) + parseInt(record.minutes!) / 60,
      date: record.date!,
      details: record.details!,
      endTime: (() => {
        const endDate = new Date(Date.now());
        endDate.setHours(endDate.getHours() + 3);
        return endDate;
      })(),
      startTime: (() => {
        const endDate = new Date(Date.now());
        const totalMinutes =
          parseInt(record.hours) * 60 + parseInt(record.minutes);
        endDate.setHours(endDate.getHours() + 3);
        endDate.setMinutes(endDate.getMinutes() - totalMinutes);
        return endDate;
      })(),
    },
  });
  return res;
  } catch (error) {
    console.log("Database not connected");
    throw error;
  }
};

export const modifyRecord = async ({
  record,
}: {
  record: z.infer<typeof RecordSchema> & { id: string };
}) => {
  try {
    const res = await db.timeRecord.update({
      where: { id: record.id },
      data: {
        projectId: record.project,
        activity: record.activity,
        hours: parseInt(record.hours) + parseInt(record.minutes!) / 60,
        date: record.date!,
        details: record.details!,
      },
    });
    return res;
  } catch (error) {
    console.log("Database not connected");
    throw error;
  }
};

export const getRecords = async () => {
  try {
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
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const getRecord = async ({ id }: { id: string }) => {
  try {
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
  } catch (error) {
    console.log("Database not connected, returning null");
    return null;
  }
};

export const getEmpRecords = async ({ employeeId }: { employeeId: string }) => {
  try {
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
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const getRecordsByEmployee = async () => {
  try {
    const res = await db.timeRecord.groupBy({
      by: ["employeeId", "date"],
      _sum: {
        hours: true,
      },
    });
    const employees = await db.employee.findMany({
      include: {
        EmployeeInfo: true,
      },
    });

    const summary = res.map((record) => {
      const employee = employees.find(
        (employee) => employee.id === record.employeeId
      );
      return {
        id: `${record.employeeId}${record.date.toISOString()}`,
        employee: employee,
        hours: record._sum.hours,
        date: record.date,
      };
    });

    return summary;
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const getRecordsByProject = async () => {
  try {
    const res = await db.timeRecord.groupBy({
      by: ["projectId"],
      _sum: {
        hours: true,
      },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const getRecordsByActivity = async () => {
  try {
    const res = await db.timeRecord.groupBy({
      by: ["activity"],
      _sum: {
        hours: true,
      },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

// EMPLOYEES ACTIONS

export const getEmployeeRecords = async ({
  employeeId,
}: {
  employeeId: string;
}) => {
  try {
    const res = await db.employee.findUnique({
      where: { id: employeeId },
      include: {
        TimeRecord: true,
        EmployeeInfo: true,
      },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning null");
    return null;
  }
};

export const getRecordsEmployeeGroupByDate = async ({
  employeeId,
}: {
  employeeId: string;
}) => {
  try {
    const res = await db.timeRecord.groupBy({
      by: ["employeeId", "date"],
      where: {
        employeeId: employeeId,
      },
      _sum: {
        hours: true,
      },
    });
    const employee = await db.employee.findUnique({
      include: {
        EmployeeInfo: true,
      },
      where: {
        id: employeeId,
      },
    });

    const summary = res.map((record) => {
      return {
        id: `${record.employeeId}${record.date.toISOString()}`,
        employee: employee,
        hours: record._sum.hours,
        date: record.date,
      };
    });

    return summary;
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const getRecordsByProjectEmployee = async ({
  employeeId,
}: {
  employeeId: string;
}) => {
  try {
    const res = await db.timeRecord.groupBy({
      by: ["projectId"],
      where: {
        employeeId: employeeId,
      },
      _sum: {
        hours: true,
      },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};

export const getRecordsByActivityEmployee = async ({
  employeeId,
}: {
  employeeId: string;
}) => {
  try {
    const res = await db.timeRecord.groupBy({
      by: ["activity"],
      where: {
        employeeId: employeeId,
      },
      _sum: {
        hours: true,
      },
    });
    return res;
  } catch (error) {
    console.log("Database not connected, returning empty array");
    return [];
  }
};
