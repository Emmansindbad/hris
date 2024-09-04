import { Employee, EmployeeInfo, TimeRecord } from "@prisma/client";

export type GroupByEmployee = {
  id: string;
  employee: Employee & { EmployeeInfo: EmployeeInfo };
  hours: number;
  date: Date;
};

export type SimplifiedEmployee = {
  id: string;
  name: string;
};

export type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

export type GroupByProject = {
  projectId: string;
  _sum: { hours: number };
};

export type GroupByActivity = {
  activity: string;
  _sum: { hours: number };
};
