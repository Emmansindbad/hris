import { Employee, EmployeeInfo } from "@prisma/client";
import { getEmployees } from "../actions";
import NewPayrollForm from "./NewPayroll";

export type EmployeeWithInfo = Employee & {
  EmployeeInfo: EmployeeInfo;
};

const NewPayrollTab = async () => {
  const employees = (await getEmployees()) as EmployeeWithInfo[];

  return <NewPayrollForm employees={employees} />;
};

export default NewPayrollTab;
