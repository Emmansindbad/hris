import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RecordsTable from "./RecordsTable";
import Dashboard from "./Dashboard";
import {
  getRecords,
  getRecordsByActivity,
  getRecordsByEmployee,
  getRecordsByProject,
} from "./actions";
import { Employee, EmployeeInfo, TimeRecord } from "@prisma/client";
import DetailedRecordsTable from "./DetailedRecordsTable";
import DetailedRecords from "./DetailedRecords";
import TimeSheetForm from "./TimeSheetForm";
import RecordsPage from "./RecordsPage";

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

type GroupByEmployee = {
  id: string;
  employee: Employee & { EmployeeInfo: EmployeeInfo };
  hours: number;
  date: Date;
};

const RecordsViewAdmin = async () => {
  const records = (await getRecords()) as EmployeeRecord[];
  const recordsByEmployee = (await getRecordsByEmployee()) as GroupByEmployee[];
  const recordsByProject = (await getRecordsByProject()) as GroupByProject[];
  const recordsByActivity = (await getRecordsByActivity()) as GroupByActivity[];
  console.log(recordsByEmployee);

  return (
    <Tabs defaultValue="records-view" className="w-full">
      <TabsList className="grid grid-cols-4 w-full">
        <TabsTrigger value="records-view">Timesheet Records</TabsTrigger>
        <TabsTrigger value="detailed-records">Detailed Records</TabsTrigger>
        <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
        <TabsTrigger value="form">Timesheet Form</TabsTrigger>
      </TabsList>
      <TabsContent
        value="records-view"
        className="flex justify-center items-center w-full"
      >
        <RecordsPage records={recordsByEmployee} />
      </TabsContent>
      <TabsContent
        value="detailed-records"
        className="flex justify-center items-center w-full"
      >
        <DetailedRecords records={records} />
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
      <TabsContent
        value="form"
        className="flex justify-center items-center w-full"
      >
        <TimeSheetForm />
      </TabsContent>
    </Tabs>
  );
};

export default RecordsViewAdmin;
