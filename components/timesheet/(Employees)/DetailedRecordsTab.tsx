import { Project } from "@prisma/client";
import { getEmpRecords, getProjects } from "@/app/(default)/timesheet/actions";
import { EmployeeRecord } from "@/models/Timesheet";
import DetailedRecords from "./DetailedRecords";
import { Loader2 } from "lucide-react";
import { Suspense } from "react";

export const dynamic = true;
const DetailedRecordsTab = async () => {
  const records = (await getEmpRecords({
    employeeId: "S0000002",
  })) as EmployeeRecord[];
  const projects = (await getProjects()) as Project[];

  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
          <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
          <p className="text-black/80 text-2xl">Loading Employees Data</p>
        </div>
      }
    >
      <DetailedRecords initialRecords={records} initialProjects={projects} />
    </Suspense>
  );
};
export default DetailedRecordsTab;
