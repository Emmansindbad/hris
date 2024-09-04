import { Project } from "@prisma/client";
import {
  getProjects,
  getRecordsByActivity,
  getRecordsByProject,
} from "../actions";
import { GroupByActivity, GroupByProject } from "../models";
import Dashboard from "./AdminDashboard";

export const dynamic = true;
const AdminDashboardTab = async () => {
  const projectGroups = (await getRecordsByProject()) as GroupByProject[];
  const activityGroups = (await getRecordsByActivity()) as GroupByActivity[];
  const projects = (await getProjects()) as Project[];
  return (
    <Dashboard
      projectGroups={projectGroups}
      activityGroups={activityGroups}
      projects={projects}
    />
  );
};
export default AdminDashboardTab;
