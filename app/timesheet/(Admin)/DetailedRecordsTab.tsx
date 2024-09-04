import { Project } from "@prisma/client";
import { getProjects, getRecords } from "../actions";
import { EmployeeRecord } from "../models";
import DetailedRecords from "./DetailedRecords";

export const dynamic = true;
const DetailedRecordsTab = async () => {
  const records = (await getRecords()) as EmployeeRecord[];
  const projects = (await getProjects()) as Project[];
  return <DetailedRecords records={records} projects={projects} />;
};
export default DetailedRecordsTab;
