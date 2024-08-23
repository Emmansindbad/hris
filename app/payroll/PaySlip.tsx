"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { MONTHS, MONTHS_NUM_MAPPER } from "@/validators/option-validator";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { getEmployees, getPayrolls } from "./actions";
import { Employee, EmployeeInfo, PayRoll } from "@prisma/client";
import { useQueries } from "@tanstack/react-query";
import { ScrollArea } from "@/components/ui/scroll-area";
import PayrollDetails from "./PayrollDetails";

export type EmployeeWithInfo = Employee & {
  EmployeeInfo: EmployeeInfo;
};

const PaySlip = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queries = useQueries({
    queries: [
      {
        queryKey: ["employees"],
        queryFn: async () => {
          return getEmployees() as Promise<EmployeeWithInfo[]>;
        },
      },
      {
        queryKey: ["payrolls"],
        queryFn: async () => {
          return getPayrolls() as Promise<PayRoll[]>;
        },
      },
    ],
  });

  const employees = queries[0].data;
  const payrolls = queries[1].data;
  const loading = queries.some((query) => query.isLoading);
  const error = queries.some((query) => query.isError);

  useEffect(() => {
    const initialParams = new URLSearchParams(searchParams.toString());
    if (!initialParams.has("tab") || initialParams.get("tab") !== "payslip") {
      initialParams.set("tab", "payslip");
      if (employees?.length) {
        initialParams.set("emp", employees[0].id);
      }
      if (
        initialParams.get("month") === null ||
        !parseInt(initialParams.get("month")!)
      ) {
        initialParams.set("month", (new Date().getMonth() + 1).toString());
      }
      if (
        initialParams.get("year") === null ||
        !parseInt(initialParams.get("year")!)
      ) {
        initialParams.set("year", new Date().getFullYear().toString());
      }
    }
    router.replace(pathname + "?" + initialParams.toString());
  }, [pathname, employees]);

  const updateSearchParams = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    router.replace(pathname + "?" + newParams.toString());
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Payroll Data</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">Error Loading Data</p>
      </div>
    );
  }

  if (
    !searchParams.get("emp") ||
    !searchParams.get("month") ||
    !searchParams.get("year")
  ) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Payroll Data</p>
      </div>
    );
  }

  return (
    <div className="">
      <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 justify-center items-start my-6">
        <div className="relative flex flex-col gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-full justify-between"
              >
                {employees?.find((emp) => emp.id === searchParams.get("emp"))!
                  .name || "Select Employee"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <ScrollArea className="w-[200px] h-[150px]">
                {employees?.map((employee) => {
                  return (
                    <DropdownMenuItem
                      key={employee.id}
                      className={cn(
                        "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                        {
                          "bg-zinc-100":
                            employee.id === searchParams.get("emp"),
                        },
                      )}
                      onClick={() => {
                        updateSearchParams("emp", employee.id);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          employee.id === searchParams.get("emp")
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                      {employee.name}
                    </DropdownMenuItem>
                  );
                })}
              </ScrollArea>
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
                          searchParams.get("month") ===
                          MONTHS_NUM_MAPPER[month.value].toString(),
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
                        searchParams.get("month") ===
                          MONTHS_NUM_MAPPER[month.value].toString()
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
                            searchParams.get("year") === year.toString(),
                        },
                      )}
                      onClick={() => {
                        updateSearchParams("year", year.toString());
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          searchParams.get("year") === year.toString()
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
      <PayrollDetails
        employee={employees?.find((emp) => emp.id === searchParams.get("emp"))!}
        payrollRecord={
          payrolls?.find(
            (payroll) =>
              payroll.employeeId === searchParams.get("emp") &&
              payroll.month.toString() === searchParams.get("month") &&
              payroll.year.toString() === searchParams.get("year"),
          )!
        }
      ></PayrollDetails>
    </div>
  );
};

export default PaySlip;
