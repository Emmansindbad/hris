import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import SalaryReport from "./(Report)/SalaryReport";
import { getEmployees, getPayrolls } from "@/app/(default)/payroll/actions";
import { EmployeeWithInfo, PayRollRecords } from "@/models/Payroll";

const PayrollEmployeeView = async () => {
  const employees = (await getEmployees()) as EmployeeWithInfo[];
  const payrolls = (await getPayrolls()) as PayRollRecords[];

  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      <SalaryReport initialEmployees={employees} initialPayrolls={payrolls} />
    </MaxWidthWrapper>
  );
};

export default PayrollEmployeeView;
