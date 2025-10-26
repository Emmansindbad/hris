import { getEmployees, getPayrolls } from "@/app/(default)/payroll/actions";
import SalaryReport from "./SalaryReport";
import { EmployeeWithInfo, PayRollRecords } from "@/models/Payroll";
import { Loader2 } from "lucide-react";
import { Suspense } from "react";

const ReportTab = async () => {
  const employees = (await getEmployees()) as EmployeeWithInfo[];
  const payrolls = (await getPayrolls()) as PayRollRecords[];

  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
          <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
          <p className="text-black/80 text-2xl">Loading Data...</p>
        </div>
      }
    >
      <SalaryReport initialEmployees={employees} initialPayrolls={payrolls} />
    </Suspense>
  );
};

export default ReportTab;
