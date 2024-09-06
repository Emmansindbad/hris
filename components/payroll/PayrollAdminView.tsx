"use client";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReactNode, useEffect, useState } from "react";

const PayrollAdminView = ({
  searchParams,
  children,
}: {
  searchParams?: { [key: string]: string | undefined };
  children: ReactNode;
}) => {
  const [tab, setTab] = useState(searchParams?.tab ?? "payslip");
  useEffect(() => {
    setTab(searchParams?.tab ?? "payslip");
  }, [searchParams]);

  return (
    <MaxWidthWrapper className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-center my-5">
      <Tabs
        value={tab}
        className="w-full"
        onValueChange={(value) => setTab(value)}
      >
        <TabsList className="grid grid-cols-3 w-full">
          <TabsTrigger value="payslip">Pay Slip</TabsTrigger>
          <TabsTrigger value="report">Salary Report</TabsTrigger>
          <TabsTrigger value="new">New Pay Slip</TabsTrigger>
        </TabsList>
        {children}
      </Tabs>
    </MaxWidthWrapper>
  );
};

export default PayrollAdminView;
