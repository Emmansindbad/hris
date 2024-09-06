import { TabsContent } from "@/components/ui/tabs";
import RecordsTab from "./(Employees)/RecordsTab";
import DetailedRecordsTab from "./(Employees)/DetailedRecordsTab";
import EmployeeDashboardTab from "./(Employees)/DashboardTab";
import NewTimesheetTab from "./NewTimeSheetTab";

const EmployeeContent = () => {
  return (
    <>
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
    </>
  );
};

export default EmployeeContent;
