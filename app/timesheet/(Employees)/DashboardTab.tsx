import { Project } from "@prisma/client";
import {
  getProjects,
  getRecordsByActivityEmployee,
  getRecordsByProjectEmployee,
} from "../actions";
import { GroupByActivity, GroupByProject } from "../models";
import Dashboard from "./EmployeeDashboard";

export const dynamic = true;
const EmployeeDashboardTab = async () => {
  const projectGroups = (await getRecordsByProjectEmployee({
    employeeId: "clzhawwl70001yjlfiha5y2ph",
  })) as GroupByProject[];
  const activityGroups = (await getRecordsByActivityEmployee({
    employeeId: "clzhawwl70001yjlfiha5y2ph",
  })) as GroupByActivity[];

  const projects = (await getProjects()) as Project[];
  return (
    <Dashboard
      projectGroups={projectGroups}
      activityGroups={activityGroups}
      projects={projects}
    />
  );
};
export default EmployeeDashboardTab;
