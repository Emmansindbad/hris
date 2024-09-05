import { Project } from "@prisma/client";
import { getEmpRecords, getProjects } from "../actions";
import { EmployeeRecord } from "../models";
import DetailedRecords from "./DetailedRecords";

export const dynamic = true;
const DetailedRecordsTab = async () => {
  const records = (await getEmpRecords({
    employeeId: "S0000002",
  })) as EmployeeRecord[];
  const projects = (await getProjects()) as Project[];

  return <DetailedRecords records={records} projects={projects} />;
};
export default DetailedRecordsTab;
