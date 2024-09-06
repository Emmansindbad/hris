"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReactNode, useEffect, useState } from "react";

const TimesheetAdminView = ({
  searchParams,
  children,
}: {
  searchParams?: { [key: string]: string | undefined };
  children: ReactNode;
}) => {
  const [tab, setTab] = useState(searchParams?.tab ?? "records-view");
  useEffect(() => {
    setTab(searchParams?.tab ?? "payslip");
  }, [searchParams]);

  return (
    <Tabs
      value={tab}
      className="w-full"
      onValueChange={(value) => setTab(value)}
    >
      <TabsList className="grid grid-cols-4 w-full">
        <TabsTrigger value="records-view">Timesheet Records</TabsTrigger>
        <TabsTrigger value="detailed-records">Detailed Records</TabsTrigger>
        <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
        <TabsTrigger value="form">Timesheet Form</TabsTrigger>
      </TabsList>
      {children}
    </Tabs>
  );
};

export default TimesheetAdminView;
