import { TabsContent } from "@/components/ui/tabs";
import DetailedRecordsTab from "./(Admin)/DetailedRecordsTab";
import AdminDashboardTab from "./(Admin)/DashboardTab";
import NewTimesheetTab from "./NewTimeSheetTab";
import RecordsTab from "./(Admin)/RecordsTab";
const AdminContent = () => {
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
        <AdminDashboardTab />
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

export default AdminContent;
