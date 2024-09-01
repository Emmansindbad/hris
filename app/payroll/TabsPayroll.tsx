import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import NewPayrollTab from "./(NewPayroll)/NewPayrollTab";
const TabsPayroll = () => {
  return (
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
        <PaySlipTab />
      </TabsContent>
      <TabsContent
        value="report"
        className="flex justify-center items-center w-full"
      >
        <SalaryReportTab />
      </TabsContent>
      <TabsContent
        value="new"
        className="flex justify-center items-center w-full"
      >
        <NewPayrollTab />
      </TabsContent>
    </Tabs>
  );
};

export default TabsPayroll;
