import { Project } from "@prisma/client";
import {
  getProjects,
  getRecordsByActivityEmployee,
  getRecordsByProjectEmployee,
} from "@/app/(default)/timesheet/actions";
import { GroupByActivity, GroupByProject } from "@/models/Timesheet";
import Dashboard from "./EmployeeDashboard";

export const dynamic = true;
const EmployeeDashboardTab = async () => {
  const projectGroups = (await getRecordsByProjectEmployee({
    employeeId: "S0000002",
  })) as GroupByProject[];
  const activityGroups = (await getRecordsByActivityEmployee({
    employeeId: "S0000002",
  })) as GroupByActivity[];

  const projects = (await getProjects()) as Project[];
  return (
    <Dashboard
      initialProjectGroups={projectGroups}
      initialActivityGroups={activityGroups}
      initialProjects={projects}
    />
  );
};
export default EmployeeDashboardTab;
