"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Employee, EmployeeInfo, TimeRecord } from "@prisma/client";
import DetailedRecords from "./(Admin)/DetailedRecords";
import AdminDashboard from "./(Admin)/AdminDashboard";
import TimeSheetForm from "./TimeSheetForm";
import RecordsPage from "./(Admin)/RecordsPage";
import { useSearchParams } from "next/navigation";

const RecordsViewAdmin = () => {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");
  return (
    <Tabs defaultValue={tab || "records-view"} className="w-full">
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
        <RecordsPage />
      </TabsContent>
      <TabsContent
        value="detailed-records"
        className="flex justify-center items-center w-full"
      >
        <DetailedRecords />
      </TabsContent>
      <TabsContent
        value="dashboard"
        className="flex justify-center items-center w-full"
      >
        <AdminDashboard />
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
