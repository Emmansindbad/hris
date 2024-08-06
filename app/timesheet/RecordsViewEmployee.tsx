import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TimeSheetForm from "./TimeSheetForm";
import EmployeeRecords from "./EmployeeRecords";
import { getEmpRecords } from "./actions";
import { Employee, EmployeeInfo, TimeRecord } from "@prisma/client";

type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

const RecordsViewEmployee = async () => {
  const records = (await getEmpRecords({
    employeeId: "clzhawwl70001yjlfiha5y2ph",
  })) as EmployeeRecord[];
  return (
    <Tabs
      defaultValue="records-view"
      className="flex flex-col justify-center items-center gap-8"
    >
      <TabsList>
        <TabsTrigger value="records-view">Timesheet Records</TabsTrigger>
        <TabsTrigger value="add-record">Add New Record</TabsTrigger>
      </TabsList>
      <TabsContent
        value="records-view"
        className="flex justify-center items-center w-full"
      >
        <EmployeeRecords records={records} />
      </TabsContent>
      <TabsContent
        value="add-record"
        className="flex justify-center items-center w-full"
      >
        <TimeSheetForm />
      </TabsContent>
    </Tabs>
  );
};

export default RecordsViewEmployee;
