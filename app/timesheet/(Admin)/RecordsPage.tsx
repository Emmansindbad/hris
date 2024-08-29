"use client";
import { cn } from "@/lib/utils";
import {
  DEPARTMENT,
  DEPARTMENT_MAPPER,
  SORT_DATES,
  EMPLOYEE_STATUS,
  EMPLOYEE_STATUS_MAPPER,
  TIME_CATEGORIES,
  TIME_CATEGORIES_MAPPER,
} from "@/validators/option-validator";
import {
  Employee,
  EmployeeInfo,
  Department,
  EmployeeStatus,
} from "@prisma/client";
import { Button } from "@/components/ui/button";
import { ChevronsUpDown, Check, Loader2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import RecordsTable from "./RecordsTable";
import { getRecordsByEmployee } from "../actions";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type GroupByEmployee = {
  id: string;
  employee: Employee & { EmployeeInfo: EmployeeInfo };
  hours: number;
  date: Date;
};

type SimplifiedEmployee = {
  id: string;
  name: string;
};

type TimeCategories = "satisfactory" | "unsatisfactory" | "excellent";

const RecordsPage = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const {
    data: records,
    isLoading: recordsLoading,
    isError: recordsError,
  } = useQuery({
    queryKey: ["recordsPageEmployee-Admin"],
    queryFn: async () => getRecordsByEmployee() as Promise<GroupByEmployee[]>,
    staleTime: 0,
  });

  useEffect(() => {
    const initialParams = new URLSearchParams(searchParams.toString());
    if (
      !initialParams.has("tab") ||
      initialParams.get("tab") !== "records-view"
    ) {
      initialParams.delete("tab");
      initialParams.delete("sort");
      initialParams.delete("emp");
      initialParams.delete("dept");
      initialParams.delete("proj");
      initialParams.delete("act");
      initialParams.set("tab", "records-view");
    }
    if (!initialParams.has("sort")) {
      initialParams.set("sort", "descending");
    }
    router.replace(pathname + "?" + initialParams.toString());
  }, []);

  const sortEmployees = ({
    empRecords,
    option,
  }: {
    empRecords: GroupByEmployee[] | undefined;
    option: { label: string; value: string };
  }) => {
    if (!empRecords) return;
    let sorted = empRecords;
    if (!sorted) return;
    switch (option.value) {
      case "descending":
        sorted.sort((a, b) => b.date.getTime() - a.date.getTime());
        break;
      case "ascending":
        sorted.sort((a, b) => a.date.getTime() - b.date.getTime());
        break;
    }
    return sorted;
  };

  const employees = useMemo(() => {
    const emps = new Map<string, SimplifiedEmployee>();
    records &&
      records.forEach((record) => {
        const employee: SimplifiedEmployee = {
          id: record.employee.id,
          name: record.employee.name,
        };
        emps.set(employee.id, employee);
      });
    return Array.from(emps.values());
  }, [records]);

  const filterRecords = () => {
    let filteredRecords = records;
    if (!filteredRecords) return [];
    if (searchParams.get("emp")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.employee.id === searchParams.get("emp"),
      );
    }
    if (searchParams.get("dept")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.employee.department === searchParams.get("dept"),
      );
    }
    if (searchParams.get("status")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.employee.status === searchParams.get("status"),
      );
    }
    if (searchParams.get("time")) {
      filteredRecords = filteredRecords.filter((record) => {
        const time = record.hours;
        switch (searchParams.get("time")) {
          case "satisfactory":
            return (
              (time >= 6 && record.employee.status === "fulltime") ||
              (time >= 3 && record.employee.status === "parttime")
            );
          case "unsatisfactory":
            return (
              (time < 6 && record.employee.status === "fulltime") ||
              (time < 3 && record.employee.status === "parttime")
            );
          case "excellent":
            return (
              (time >= 8 && record.employee.status === "fulltime") ||
              (time >= 4 && record.employee.status === "parttime")
            );
        }
      });
    }

    if (searchParams.get("sort")) {
      filteredRecords = sortEmployees({
        empRecords: filteredRecords,
        option: SORT_DATES.options.find(
          (option) => option.value === searchParams.get("sort"),
        )!,
      });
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

  if (recordsLoading) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Employees Data</p>
      </div>
    );
  }

  if (!records) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">No Data Found</p>
      </div>
    );
  }

  if (recordsError) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">Error Loading Data</p>
      </div>
    );
  }

  return (
    <MaxWidthWrapper>
      <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 justify-center items-start my-6">
        <div className="relative flex flex-col gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-full justify-between"
              >
                {records.find(
                  (record) => record.employee.id === searchParams.get("emp"),
                )?.employee.name || "All Employees"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                  {
                    "bg-zinc-100": !searchParams.get("emp"),
                  },
                )}
                onClick={() => {
                  updateSearchParams("emp", null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    !searchParams.get("emp") ? "opacity-100" : "opacity-0",
                  )}
                />
                All Employees
              </DropdownMenuItem>

              {employees.map((employee) => (
                <DropdownMenuItem
                  key={employee.id}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100 justify-start",
                    {
                      "bg-zinc-100": searchParams.get("emp") === employee.id,
                    },
                  )}
                  onClick={() => {
                    updateSearchParams("emp", employee.id);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      searchParams.get("emp") === employee.id
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                  {employee.name}
                </DropdownMenuItem>
              ))}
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
                {[null, "descending"].includes(searchParams.get("sort"))
                  ? "Descending"
                  : "Ascending"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {SORT_DATES.options.map((option) => (
                <DropdownMenuItem
                  key={option.label}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100 justify-start",
                    {
                      "bg-zinc-100": searchParams.get("sort") === option.value,
                    },
                  )}
                  onClick={() => {
                    updateSearchParams("sort", option.value);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      searchParams.get("sort") === option.value
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                  {option.label}
                </DropdownMenuItem>
              ))}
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
                {searchParams.get("dept")
                  ? DEPARTMENT_MAPPER[searchParams.get("dept") as Department]
                  : "All Departments"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                  {
                    "bg-zinc-100": !searchParams.get("dept"),
                  },
                )}
                onClick={() => {
                  updateSearchParams("dept", null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    !searchParams.get("dept") ? "opacity-100" : "opacity-0",
                  )}
                />
                All Departments
              </DropdownMenuItem>
              {DEPARTMENT.options.map((department) => (
                <DropdownMenuItem
                  key={department.value}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                    {
                      "bg-zinc-100":
                        department.value === searchParams.get("dept"),
                    },
                  )}
                  onClick={() => {
                    updateSearchParams("dept", department.value);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      department.value === searchParams.get("dept")
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                  {DEPARTMENT_MAPPER[department.value as Department]}
                </DropdownMenuItem>
              ))}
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
                {searchParams.get("status")
                  ? EMPLOYEE_STATUS_MAPPER[
                      searchParams.get("status") as EmployeeStatus
                    ]
                  : "All Statuses"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                  {
                    "bg-zinc-100": !searchParams.get("status"),
                  },
                )}
                onClick={() => {
                  updateSearchParams("status", null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    !searchParams.get("status") ? "opacity-100" : "opacity-0",
                  )}
                />
                All Statuses
              </DropdownMenuItem>
              {EMPLOYEE_STATUS.options.map((status) => (
                <DropdownMenuItem
                  key={status.value}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                    {
                      "bg-zinc-100":
                        status.value === searchParams.get("status"),
                    },
                  )}
                  onClick={() => {
                    updateSearchParams("status", status.value);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      status.value === searchParams.get("status")
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                  {EMPLOYEE_STATUS_MAPPER[status.value as EmployeeStatus]}
                </DropdownMenuItem>
              ))}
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
                {searchParams.get("time")
                  ? TIME_CATEGORIES_MAPPER[
                      searchParams.get("time") as TimeCategories
                    ]
                  : "All Time Categories"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                  {
                    "bg-zinc-100": !searchParams.get("time"),
                  },
                )}
                onClick={() => {
                  updateSearchParams("time", null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    !searchParams.get("time") ? "opacity-100" : "opacity-0",
                  )}
                />
                All Time Categories
              </DropdownMenuItem>
              {TIME_CATEGORIES.options.map((category) => (
                <DropdownMenuItem
                  key={category.value}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                    {
                      "bg-zinc-100":
                        category.value === searchParams.get("time"),
                    },
                  )}
                  onClick={() => {
                    updateSearchParams("time", category.value);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      category.value === searchParams.get("time")
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                  {TIME_CATEGORIES_MAPPER[category.value as TimeCategories]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <RecordsTable records={filterRecords()} />
    </MaxWidthWrapper>
  );
};
export default RecordsPage;
