import { Project } from "@prisma/client";
import {
  getProjects,
  getRecordsByActivity,
  getRecordsByProject,
} from "@/app/(default)/timesheet/actions";
import { GroupByActivity, GroupByProject } from "@/models/Timesheet";
import Dashboard from "./AdminDashboard";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

export const dynamic = true;
const AdminDashboardTab = async () => {
  const projectGroups = (await getRecordsByProject()) as GroupByProject[];
  const activityGroups = (await getRecordsByActivity()) as GroupByActivity[];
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
      <Dashboard
        initialProjectGroups={projectGroups}
        initialActivityGroups={activityGroups}
        initialProjects={projects}
      />
    </Suspense>
  );
};
export default AdminDashboardTab;
