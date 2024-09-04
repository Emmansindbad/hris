import { Project } from "@prisma/client";
import { getProjects } from "./actions";
import TimeSheetForm from "./TimeSheetForm";

export const dynamic = true;
const NewTimesheetTab = async () => {
  const projects = (await getProjects()) as Project[];
  return <TimeSheetForm projects={projects} />;
};
export default NewTimesheetTab;
