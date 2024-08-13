"use client";

import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearchParams } from "next/navigation";
import PaySlip from "./PaySlip";
import SalaryReport from "./SalaryReport";

const Page = () => {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");
  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      <Tabs defaultValue={tab || "view"} className="w-full">
        <TabsList className="grid grid-cols-2 w-full">
          <TabsTrigger value="view">Pay Slip</TabsTrigger>
          <TabsTrigger value="report">Salary Report</TabsTrigger>
        </TabsList>
        <TabsContent
          value="view"
          className="flex justify-center items-center w-full"
        >
          <PaySlip />
        </TabsContent>
        <TabsContent
          value="report"
          className="flex justify-center items-center w-full"
        >
          <SalaryReport />
        </TabsContent>
      </Tabs>
    </MaxWidthWrapper>
  );
};

// {employees.map((employee) => (
//   <DropdownMenuItem
//     key={employee.id}
//     className={cn(
//       "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100 justify-start",
//       {
//         "bg-zinc-100":
//           selectedEmployee &&
//           selectedEmployee!.id === employee.id,
//       },
//     )}
//     onClick={() => {
//       setSelectedEmployee(employee);
//     }}
//   >
//     <Check
//       className={cn(
//         "mr-2 h-4 w-4",
//         selectedEmployee && selectedEmployee!.id === employee.id
//           ? "opacity-100"
//           : "opacity-0",
//       )}
//     />
//     {employee.name}
//   </DropdownMenuItem>
// ))}
export default Page;
