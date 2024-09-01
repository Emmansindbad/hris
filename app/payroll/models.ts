import { Employee, EmployeeInfo, PayRoll } from "@prisma/client";

export type EmployeeWithInfo = Employee & {
  EmployeeInfo: EmployeeInfo;
};
export type PayRollRecords = PayRoll & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};
