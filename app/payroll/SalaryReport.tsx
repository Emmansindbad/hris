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
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const {
    data: payrolls,
    isLoading: payrollsLoading,
    isError: payrollsError,
  } = useQuery({
    queryKey: ["all-payrolls-list"],
    queryFn: async () => {
      return admin
        ? (getPayrolls() as Promise<PayRollRecords[]>)
        : (getPayrollByEmployee({
            employeeId: "clzhawwl70001yjlfiha5y2ph",
          }) as Promise<PayRollRecords[]>);
    },
    refetchInterval: 1000,
  });

  const {
    data: employees,
    isLoading: employeesLoading,
    isError: employeesError,
  } = useQuery({
    queryKey: ["employees-list"],
    queryFn: async () => {
      return admin
        ? (getEmployees() as Promise<EmployeeWithInfo[]>)
        : (getEmployee({
            employeeId: "S0000001",
          }) as Promise<EmployeeWithInfo>);
    },
    refetchInterval: 1000,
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

  const filterRecords = () => {
    let filteredRecords = payrolls;
    if (!filteredRecords) return [];
    if (searchParams.get("emp")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.employee.id === searchParams.get("emp"),
      );
    }
    if (searchParams.get("year")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.year === parseInt(searchParams.get("year")!),
      );
    }
    if (searchParams.get("month")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.month === parseInt(searchParams.get("month")!),
      );
    }
    return filteredRecords;
  };

  const updateSearchParams = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    router.replace(pathname + "?" + newParams.toString());
  };

  if (payrollsLoading || employeesLoading) {
    console.log(payrollsLoading, employeesLoading);
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Data...</p>
      </div>
    );
  }

  if (payrollsError || employeesError) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">Error Loading Data</p>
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
                  {(Array.isArray(employees) &&
                    searchParams.has("emp") &&
                    employees.find((emp) => emp.id === searchParams.get("emp"))!
                      .name) ||
                    "All Employees"}
                  <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem
                  key={"all"}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                    {
                      "bg-zinc-100": !searchParams.has("emp"),
                    },
                  )}
                  onClick={() => {
                    updateSearchParams("emp", null);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      !searchParams.has("emp") ? "opacity-100" : "opacity-0",
                    )}
                  />
                  All Employees
                </DropdownMenuItem>
                {Array.isArray(employees) &&
                  employees.map((emp) => {
                    return (
                      <DropdownMenuItem
                        key={emp.id}
                        className={cn(
                          "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                          {
                            "bg-zinc-100": searchParams.get("emp") === emp.id,
                          },
                        )}
                        onClick={() => {
                          updateSearchParams("emp", emp.id);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            searchParams.get("emp") === emp.id
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        {emp.name}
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
                  {
                    MONTHS.options[
                      searchParams.get("month")
                        ? parseInt(searchParams.get("month")!) - 1
                        : new Date().getMonth()
                    ].label
                  }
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
                            parseInt(
                              searchParams.get("month") ||
                                new Date().getFullYear().toString(),
                            ) === MONTHS_NUM_MAPPER[month.value],
                        },
                      )}
                      onClick={() => {
                        updateSearchParams(
                          "month",
                          MONTHS_NUM_MAPPER[month.value].toString(),
                        );
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          parseInt(
                            searchParams.get("month") ||
                              new Date().getFullYear().toString(),
                          ) === MONTHS_NUM_MAPPER[month.value]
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
                  {searchParams.get("year") || new Date().getFullYear()}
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
                            "bg-zinc-100":
                              parseInt(
                                searchParams.get("year") ||
                                  new Date().getFullYear().toString(),
                              ) === year,
                          },
                        )}
                        onClick={() => {
                          updateSearchParams("year", year.toString());
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            parseInt(
                              searchParams.get("year") ||
                                new Date().getFullYear().toString(),
                            ) === year
                              ? "opacity-100"
                              : "opacity-0",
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
      <SalaryTable records={filterRecords()} />
    </MaxWidthWrapper>
  );
};

export default SalaryReport;
