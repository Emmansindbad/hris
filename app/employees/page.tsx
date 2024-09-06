import { EmployeeWithInfo } from "@/models/Payroll";
import { getAllEmployees } from "./actions";
import EmployeeReport from "./EmployeeReport";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

const Page = async () => {
  const records = (await getAllEmployees()) as EmployeeWithInfo[];
  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
          <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
          <p className="text-black/80 text-2xl">Loading Employees Data</p>
        </div>
      }
    >
      <EmployeeReport employees={records} />
    </Suspense>
  );
};

export default Page;
