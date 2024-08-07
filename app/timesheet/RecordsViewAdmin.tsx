import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RecordsTable from "./RecordsTable";
import Dashboard from "./Dashboard";
import {
  getRecords,
  getRecordsByActivity,
  getRecordsByProject,
} from "./actions";
import { Employee, EmployeeInfo, TimeRecord } from "@prisma/client";

type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

type GroupByProject = {
  project: string;
  _sum: { hours: number };
};
type GroupByActivity = {
  activity: string;
  _sum: { hours: number };
};

const RecordsViewAdmin = async () => {
  const records = (await getRecords()) as EmployeeRecord[];
  const recordsByProject = (await getRecordsByProject()) as GroupByProject[];
  const recordsByActivity = (await getRecordsByActivity()) as GroupByActivity[];

  console.log(recordsByProject);
  return (
    <Tabs
      defaultValue="records-view"
      className="flex flex-col justify-center items-center gap-8"
    >
      <TabsList>
        <TabsTrigger value="records-view">Timesheet Records</TabsTrigger>
        <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
      </TabsList>
      <TabsContent
        value="records-view"
        className="flex justify-center items-center w-full"
      >
        <RecordsTable records={records} />
      </TabsContent>
      <TabsContent
        value="dashboard"
        className="flex justify-center items-center w-full"
      >
        <Dashboard
          projectGroups={recordsByProject}
          activityGroups={recordsByActivity}
        />
      </TabsContent>
    </Tabs>
  );
};

export default RecordsViewAdmin;
