import { TabsContent } from "@/components/ui/tabs";
import PaySlipTab from "./(PaySlip)/PaySlipTab";
import NewPayrollTab from "./(NewPayroll)/NewPayrollTab";
import ReportTab from "./(Report)/ReportTab";
const PayrollContent = () => {
  return (
    <>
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
        <ReportTab />
      </TabsContent>
      <TabsContent
        value="new"
        className="flex justify-center items-center w-full"
      >
        <NewPayrollTab />
      </TabsContent>
    </>
  );
};
export default PayrollContent;
