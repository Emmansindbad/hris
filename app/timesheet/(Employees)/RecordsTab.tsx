import { getRecordsEmployeeGroupByDate } from "../actions";
import { GroupByEmployee } from "../models";
import RecordsPage from "./RecordsPage";

export const dynamic = true;
const RecordsTab = async () => {
  const records = (await getRecordsEmployeeGroupByDate({
    employeeId: "S0000002",
  })) as GroupByEmployee[];
  return <RecordsPage records={records} />;
};
export default RecordsTab;
