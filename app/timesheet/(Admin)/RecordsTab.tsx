import { getRecordsByEmployee } from "../actions";
import { GroupByEmployee } from "../models";
import RecordsPage from "./RecordsPage";

export const dynamic = true;

const RecordsTab = async () => {
  const records = (await getRecordsByEmployee()) as GroupByEmployee[];
  return <RecordsPage records={records} />;
};
export default RecordsTab;
