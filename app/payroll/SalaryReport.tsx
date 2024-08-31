"use client";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { MONTHS, MONTHS_NUM_MAPPER } from "@/validators/option-validator";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Employee, EmployeeInfo, PayRoll } from "@prisma/client";
import { useQuery } from "@tanstack/react-query";
import {
  getEmployee,
  getEmployees,
  getPayrollByEmployee,
  getPayrolls,
} from "./actions";
import { useAuthStore } from "@/store/AuthStore";
import SalaryTable from "./SalaryTable";

export const dynamic = "force-dynamic";

type PayRollRecords = PayRoll & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

type EmployeeWithInfo = Employee & {
  EmployeeInfo: EmployeeInfo;
};

const SalaryReport = () => {
  const admin = useAuthStore((state) => state.user?.isAdmin);
  const searchParams = useSearchParams();

  const [currYear, setCurrYear] = useState(new Date().getFullYear());
  const [currMonth, setCurrMonth] = useState(new Date().getMonth());
  const router = useRouter();
  const pathname = usePathname();

  const { data: payrolls, isLoading: payrollsLoading } = useQuery({
    queryKey: ["all-payrolls-lists"],
    queryFn: async () => {
      return admin
        ? (getPayrolls() as Promise<PayRollRecords[]>)
        : (getPayrollByEmployee({
            employeeId: "clzhawwl70001yjlfiha5y2ph",
          }) as Promise<PayRollRecords[]>);
    },
    staleTime: 0,
  });

  const { data: employees, isLoading: employeesLoading } = useQuery({
    queryKey: ["all-employees-lists"],
    queryFn: async () => {
      return admin
        ? (getEmployees() as Promise<EmployeeWithInfo[]>)
        : (getEmployee({
            employeeId: "clzhawwl70001yjlfiha5y2ph",
          }) as Promise<EmployeeWithInfo>);
    },
    staleTime: 0,
  });

  useEffect(() => {
    const initialParams = new URLSearchParams(searchParams.toString());
    if (!initialParams.has("tab") || initialParams.get("tab") !== "report") {
      initialParams.set("tab", "report");
      initialParams.delete("emp");
      initialParams.delete("year");
      initialParams.delete("month");
    }
    router.replace(pathname + "?" + initialParams.toString());
  }, [pathname]);

  const updateSearchParams = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    router.replace(pathname + "?" + newParams.toString());
  };

  if (payrollsLoading) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Data...</p>
      </div>
    );
  }

  return (
    <MaxWidthWrapper className="my-4">
      {admin && (
        <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 justify-center items-start my-6">
          <div className="relative flex flex-col gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  className="w-full justify-between"
                >
                  {}
                  <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem
                  key={"all"}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                    {
                      // "bg-zinc-100": !selectedEmployee,
                    },
                  )}
                  // onClick={() => {
                  //   setSelectedEmployee(null);
                  // }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      // !selectedEmployee ? "opacity-100" : "opacity-0",
                    )}
                  />
                  Jaafar Al Muallim
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="relative flex flex-col gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  className="w-full justify-between"
                >
                  {MONTHS.options[new Date().getMonth()].label}
                  <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {MONTHS.options.map((month) => {
                  return (
                    <DropdownMenuItem
                      key={month.value}
                      className={cn(
                        "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                        {
                          "bg-zinc-100":
                            currMonth === MONTHS_NUM_MAPPER[month.value],
                        },
                      )}
                      onClick={() => {
                        setCurrMonth(MONTHS_NUM_MAPPER[month.value]);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          currMonth === MONTHS_NUM_MAPPER[month.value]
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                      {month.label}
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="relative flex flex-col gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  className="w-full justify-between"
                >
                  {new Date().getFullYear()}
                  <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {[new Date().getFullYear() - 1, new Date().getFullYear()].map(
                  (year) => {
                    return (
                      <DropdownMenuItem
                        key={year}
                        className={cn(
                          "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                          {
                            "bg-zinc-100": currYear === year,
                          },
                        )}
                        onClick={() => {
                          setCurrYear(year);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            currYear === year ? "opacity-100" : "opacity-0",
                          )}
                        />
                        {year}
                      </DropdownMenuItem>
                    );
                  },
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      )}
      <SalaryTable records={payrolls} />
    </MaxWidthWrapper>
  );
};

export default SalaryReport;
