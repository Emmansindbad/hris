"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TimeSheetForm from "./TimeSheetForm";
import {
  getEmpRecords,
  getRecordsByActivityEmployee,
  getRecordsByProjectEmployee,
  getRecordsEmployeeGroupByDate,
} from "./actions";
import { Employee, EmployeeInfo, TimeRecord } from "@prisma/client";
import RecordsPage from "./(Employees)/RecordsPage";
import DetailedRecords from "./(Employees)/DetailedRecords";
import Dashboard from "./(Employees)/EmployeeDashboard";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

type GroupByEmployee = {
  id: string;
  employee: Employee & { EmployeeInfo: EmployeeInfo };
  hours: number;
  date: Date;
};

type GroupByProject = {
  project: string;
  _sum: { hours: number };
};
type GroupByActivity = {
  activity: string;
  _sum: { hours: number };
};

const RecordsViewEmployee = () => {
  // const records = (await getEmpRecords({
  //   employeeId: "clzhawwl70001yjlfiha5y2ph",
  // })) as EmployeeRecord[];
  // const recordByEmployee = (await getRecordsEmployeeGroupByDate({
  //   employeeId: "clzhawwl70001yjlfiha5y2ph",
  // })) as GroupByEmployee[];
  // console.log(recordByEmployee);
  //
  // const recordsByProject = (await getRecordsByProjectEmployee({
  //   employeeId: "clzhawwl70001yjlfiha5y2ph",
  // })) as GroupByProject[];
  // const recordsByActivity = (await getRecordsByActivityEmployee({
  //   employeeId: "clzhawwl70001yjlfiha5y2ph",
  // })) as GroupByActivity[];

  const {
    data: records,
    isLoading: recordsLoading,
    isError: recordsError,
  } = useQuery({
    queryKey: ["records"],
    queryFn: async () =>
      getEmpRecords({
        employeeId: "clzhawwl70001yjlfiha5y2ph",
      }) as Promise<EmployeeRecord[]>,
  });

  const {
    data: recordsByEmployee,
    isLoading: recordsByEmployeeLoading,
    isError: recordsByEmployeeError,
  } = useQuery({
    queryKey: ["recordsByEmployee"],
    queryFn: async () =>
      getRecordsEmployeeGroupByDate({
        employeeId: "clzhawwl70001yjlfiha5y2ph",
      }) as Promise<GroupByEmployee[]>,
  });

  const {
    data: recordsByProject,
    isLoading: recordsByProjectLoading,
    isError: recordsByProjectError,
  } = useQuery({
    queryKey: ["recordsByProject"],
    queryFn: async () =>
      getRecordsByProjectEmployee({
        employeeId: "clzhawwl70001yjlfiha5y2ph",
      }) as Promise<GroupByProject[]>,
  });

  const {
    data: recordsByActivity,
    isLoading: recordsByActivityLoading,
    isError: recordsByActivityError,
  } = useQuery({
    queryKey: ["recordsByActivity"],
    queryFn: async () =>
      getRecordsByActivityEmployee({
        employeeId: "clzhawwl70001yjlfiha5y2ph",
      }) as Promise<GroupByActivity[]>,
  });

  if (
    recordsLoading ||
    recordsByEmployeeLoading ||
    recordsByProjectLoading ||
    recordsByActivityLoading
  ) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Employees Data</p>
      </div>
    );
  }
  if (
    recordsError ||
    recordsByEmployeeError ||
    recordsByProjectError ||
    recordsByActivityError
  ) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">Error Loading Data</p>
      </div>
    );
  }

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
        <RecordsPage records={recordsByEmployee!} />
      </TabsContent>
      <TabsContent
        value="detailed-records"
        className="flex justify-center items-center w-full"
      >
        <DetailedRecords records={records!} />
      </TabsContent>
      <TabsContent
        value="dashboard"
        className="flex justify-center items-center w-full"
      >
        <Dashboard
          projectGroups={recordsByProject!}
          activityGroups={recordsByActivity!}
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

export default RecordsViewEmployee;
