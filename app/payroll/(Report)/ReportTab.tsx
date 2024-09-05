import { EmployeeWithInfo, PayRollRecords } from "../models";
import { getEmployees, getPayrolls } from "../actions";
import SalaryReport from "./SalaryReport";

const ReportTab = async () => {
  const employees = (await getEmployees()) as EmployeeWithInfo[];
  const payrolls = (await getPayrolls()) as PayRollRecords[];

  return <SalaryReport employees={employees} payrolls={payrolls} />;
};

export default ReportTab;
