import { getRecordsEmployeeGroupByDate } from "@/app/(default)/timesheet/actions";
import { GroupByEmployee } from "@/models/Timesheet";
import RecordsPage from "./RecordsPage";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

export const dynamic = true;
const RecordsTab = async () => {
  const records = (await getRecordsEmployeeGroupByDate({
    employeeId: "S0000002",
  })) as GroupByEmployee[];
  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
          <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
          <p className="text-black/80 text-2xl">Loading Employees Data</p>
        </div>
      }
    >
      <RecordsPage initialData={records} />;
    </Suspense>
  );
};
export default RecordsTab;
