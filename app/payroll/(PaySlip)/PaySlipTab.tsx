import { PayRoll } from "@prisma/client";
import { getEmployees, getPayrolls } from "../actions";
import { EmployeeWithInfo } from "../models";
import PaySlip from "./PaySlip";

export const dynamic = true;
const PaySlipTab = async () => {
  const employees = (await getEmployees()) as EmployeeWithInfo[];
  const payrolls = (await getPayrolls()) as PayRoll[];
  return <PaySlip employees={employees} payrolls={payrolls} />;
};
export default PaySlipTab;
