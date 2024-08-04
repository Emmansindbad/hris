import { Employee, EmployeeInfo, PayRoll, TimeRecord } from "@prisma/client";
type EmployeeWithInfo = Employee & {
  info: EmployeeInfo;
  timeRecords: TimeRecord[];
  payrolls: PayRoll[];
};
type EmployeeInfoWithEmployee = EmployeeInfo & { employee: Employee };

export type { EmployeeWithInfo, EmployeeInfoWithEmployee };
