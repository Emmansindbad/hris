"use client";

import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PaySlip from "./PaySlip";
import SalaryReport from "./SalaryReport";
import { useAuthStore } from "@/store/AuthStore";
import Error from "./error";
import PayrollEmployeeView from "./PayrollEmployeeView";
import PayrollAdminView from "./PayrollAdminView";

const Page = () => {
  const user = useAuthStore((state) => state.user);
  console.log(user);
  if (!user) {
    return <Error />;
  }
  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      {user.isAdmin && <PayrollAdminView />}
      {!user.isAdmin && <PayrollEmployeeView />}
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
