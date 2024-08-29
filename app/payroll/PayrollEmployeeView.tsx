"use client";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import SalaryReport from "./SalaryReport";
const PayrollEmployeeView = () => {
  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      <SalaryReport />
    </MaxWidthWrapper>
  );
};

export default PayrollEmployeeView;
