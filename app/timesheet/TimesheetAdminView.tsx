import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RecordsTab from "./(Admin)/RecordsTab";
import DetailedRecordsTab from "./(Admin)/DetailedRecordsTab";
import AdminDashboardTab from "./(Admin)/DashboardTab";
import NewTimesheetTab from "./NewTimeSheetTab";

const TimesheetAdminView = async ({
  searchParams,
}: {
  searchParams?: { [key: string]: string | undefined };
}) => {
  console.log(searchParams);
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
        <AdminDashboardTab />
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

export default TimesheetAdminView;
