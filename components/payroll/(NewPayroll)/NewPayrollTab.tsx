import NewPayrollForm from "./NewPayroll";
import { getEmployees } from "@/app/(default)/payroll/actions";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { EmployeeWithInfo } from "@/models/Payroll";

const NewPayrollTab = async () => {
  const employees = (await getEmployees()) as EmployeeWithInfo[];

  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
          <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
          <p className="text-black/80 text-2xl">Loading Employees Data</p>
        </div>
      }
    >
      <NewPayrollForm initialEmployees={employees} />
    </Suspense>
  );
};

export default NewPayrollTab;
