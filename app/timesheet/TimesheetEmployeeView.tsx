import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EmployeeDashboardTab from "./(Employees)/DashboardTab";
import NewTimesheetTab from "./NewTimeSheetTab";
import RecordsTab from "./(Employees)/RecordsTab";
import DetailedRecordsTab from "./(Employees)/DetailedRecordsTab";

const TimesheetEmployeeView = async ({
  searchParams,
}: {
  searchParams?: { [key: string]: string | undefined };
}) => {
  return (
    <Tabs defaultValue={searchParams?.tab ?? "records-view"} className="w-full">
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
        <RecordsTab />
      </TabsContent>
      <TabsContent
        value="detailed-records"
        className="flex justify-center items-center w-full"
      >
        <DetailedRecordsTab />
      </TabsContent>
      <TabsContent
        value="dashboard"
        className="flex justify-center items-center w-full"
      >
        <EmployeeDashboardTab />
      </TabsContent>
      <TabsContent
        value="form"
        className="flex justify-center items-center w-full"
      >
        <NewTimesheetTab />
      </TabsContent>
    </Tabs>
  );
};

export default TimesheetEmployeeView;
