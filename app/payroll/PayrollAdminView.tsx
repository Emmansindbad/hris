"use client";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearchParams } from "next/navigation";
import PaySlip from "./PaySlip";
import SalaryReport from "./SalaryReport";
import NewPayroll from "./NewPayroll";
const PayrollAdminView = () => {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");
  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      <Tabs defaultValue={tab || "payslip"} className="w-full">
        <TabsList className="grid grid-cols-3 w-full">
          <TabsTrigger value="payslip">Pay Slip</TabsTrigger>
          <TabsTrigger value="report">Salary Report</TabsTrigger>
          <TabsTrigger value="new">New Pay Slip</TabsTrigger>
        </TabsList>
        <TabsContent
          value="payslip"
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

        <TabsContent
          value="new"
          className="flex justify-center items-center w-full"
        >
          <NewPayroll />
        </TabsContent>
      </Tabs>
    </MaxWidthWrapper>
  );
};

export default PayrollAdminView;
