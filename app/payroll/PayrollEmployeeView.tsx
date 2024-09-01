import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import ReportTab from "./(Report)/ReportTab";

const PayrollEmployeeView = () => {
  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      <ReportTab />
    </MaxWidthWrapper>
  );
};

export default PayrollEmployeeView;
