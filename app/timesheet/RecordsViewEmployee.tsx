"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TimeSheetForm from "./TimeSheetForm";
import RecordsPage from "./(Employees)/RecordsPage";
import DetailedRecords from "./(Employees)/DetailedRecords";
import Dashboard from "./(Employees)/EmployeeDashboard";

const RecordsViewEmployee = () => {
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
        <Dashboard />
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

export default RecordsViewEmployee;
