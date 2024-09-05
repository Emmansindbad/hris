import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PaySlipTab from "./(PaySlip)/PaySlipTab";
import NewPayrollTab from "./(NewPayroll)/NewPayrollTab";
import ReportTab from "./(Report)/ReportTab";
import { Suspense } from "react";

const PayrollAdminView = () => {
  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      <Tabs defaultValue={"payslip"} className="w-full">
        <TabsList className="grid grid-cols-3 w-full">
          <TabsTrigger value="payslip">Pay Slip</TabsTrigger>
          <TabsTrigger value="report">Salary Report</TabsTrigger>
          <TabsTrigger value="new">New Pay Slip</TabsTrigger>
        </TabsList>
        <TabsContent
          value="payslip"
          className="flex justify-center items-center w-full"
        >
          <Suspense fallback={<div>Loading...</div>}>
            <PaySlipTab />
          </Suspense>
        </TabsContent>
        <TabsContent
          value="report"
          className="flex justify-center items-center w-full"
        >
          <Suspense fallback={<div>Loading...</div>}>
            <ReportTab />
          </Suspense>
        </TabsContent>
        <TabsContent
          value="new"
          className="flex justify-center items-center w-full"
        >
          <Suspense fallback={<div>Loading...</div>}>
            <NewPayrollTab />
          </Suspense>
        </TabsContent>
      </Tabs>
    </MaxWidthWrapper>
  );
};

export default PayrollAdminView;
