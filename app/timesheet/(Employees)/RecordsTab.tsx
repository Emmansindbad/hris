import { getRecordsEmployeeGroupByDate } from "../actions";
import { GroupByEmployee } from "../models";
import RecordsPage from "./RecordsPage";

export const dynamic = true;
const RecordsTab = async () => {
  const records = (await getRecordsEmployeeGroupByDate({
    employeeId: "clzhawwl70001yjlfiha5y2ph",
  })) as GroupByEmployee[];
  return <RecordsPage records={records} />;
};
export default RecordsTab;
