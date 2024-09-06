"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReactNode, useEffect, useState } from "react";

const TimesheetEmployeeView = ({
  searchParams,
  children,
}: {
  searchParams?: { [key: string]: string | undefined };
  children: ReactNode;
}) => {
  const [tab, setTab] = useState(searchParams?.tab ?? "payslip");
  useEffect(() => {
    setTab(searchParams?.tab ?? "records-view");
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

export default TimesheetEmployeeView;
