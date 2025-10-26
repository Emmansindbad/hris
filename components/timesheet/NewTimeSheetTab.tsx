import { Project } from "@prisma/client";
import TimeSheetForm from "./TimeSheetForm";
import { getProjects } from "@/app/(default)/timesheet/actions";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

export const dynamic = true;
const NewTimesheetTab = async () => {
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
      <TimeSheetForm initialData={projects} />
    </Suspense>
  );
};
export default NewTimesheetTab;
