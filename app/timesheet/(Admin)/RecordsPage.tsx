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
    queryKey: ["recordsByEmployee"],
    queryFn: async () => getRecordsByEmployee() as Promise<GroupByEmployee[]>,
  });

  const [sortOption, setSortOption] = useState(
    SORT_DATES.options.find(
      (option) => option.value === searchParams.get("sort"),
    ) || SORT_DATES.options[1],
  );
  const [selectedDept, setSelectedDept] = useState<Department | null>(
    (searchParams.get("dept") as Department) || null,
  );
  const [selectedStatus, setSelectedStatus] = useState<EmployeeStatus | null>(
    (searchParams.get("emp_status") as EmployeeStatus) || null,
  );
  const [selectedTimeStatus, setSelectedTimeStatus] =
    useState<TimeCategories | null>(
      searchParams.get("time_status") as TimeCategories,
    );
  const [selectedEmployee, setSelectedEmployee] = useState<{
    id: string;
    name: string;
  } | null>(
    (searchParams.get("emp_id") &&
      records && {
        id: searchParams.get("emp_id")!,
        name: records!.find((emp) => emp.id === searchParams.get("emp_id"))!
          .employee.name!,
      }) ||
      null,
  );
  const [filteredRecords, setFilteredRecords] = useState<
    GroupByEmployee[] | undefined
  >(records);

  const sortEmployees = ({
    empRecords,
    option,
  }: {
    empRecords: GroupByEmployee[] | undefined;
    option: { label: string; value: string };
  }) => {
    setSortOption(option);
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

  const filterByDept = (selectedDept: Department | null) => {
    setSelectedDept(selectedDept);
    if (!selectedDept) {
      setFilteredRecords((_) => filteredRecords);
      return;
    }

    const filtered = filteredRecords!.filter(
      (emp) => emp.employee.department === selectedDept,
    );
    setFilteredRecords((prev) => filtered);
  };

  useEffect(() => {
    let filtered = records;
    const queryParams: { [key: string]: string } = {};
    queryParams["tab"] = "records-view";

    if (selectedDept) {
      filtered = filtered!.filter(
        (emp) => emp.employee.department === selectedDept,
      );
      queryParams["dept"] = selectedDept;
      console.log(searchParams);
    }

    if (selectedEmployee) {
      filtered = filtered!.filter(
        (emp) => emp.employee.id === selectedEmployee.id,
      );
      queryParams["emp_id"] = selectedEmployee.id;
    }

    if (selectedStatus) {
      filtered = filtered!.filter(
        (emp) => emp.employee.status === selectedStatus,
      );
      queryParams["emp_status"] = selectedStatus;
    }

    if (selectedTimeStatus) {
      queryParams["time_status"] = selectedTimeStatus;
      switch (selectedTimeStatus) {
        case "satisfactory":
          filtered = filtered!.filter(
            (emp) =>
              (emp.hours >= 2 &&
                emp.employee.status === EmployeeStatus.parttime) ||
              emp.hours >= 4,
          );
          break;
        case "unsatisfactory":
          filtered = filtered!.filter(
            (emp) =>
              (emp.hours < 2 &&
                emp.employee.status === EmployeeStatus.parttime) ||
              emp.hours < 4,
          );
          break;
        case "excellent":
          filtered = filtered!.filter(
            (emp) =>
              (emp.hours >= 4 &&
                emp.employee.status === EmployeeStatus.parttime) ||
              emp.hours >= 8,
          );
          break;
      }
    }
    queryParams["sort"] = sortOption.value;

    const queries = new URLSearchParams(queryParams).toString();
    router.replace(pathname + "?" + queries);

    setFilteredRecords((prev) => filtered);
  }, [
    selectedDept,
    sortOption,
    records,
    selectedEmployee,
    selectedStatus,
    selectedTimeStatus,
  ]);

  const sortedRecords = useMemo(() => {
    return sortEmployees({ empRecords: filteredRecords, option: sortOption });
  }, [filteredRecords, sortOption]);

  if (recordsLoading) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Employees Data</p>
      </div>
    );
  }

  if (!sortedRecords) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Employees Data</p>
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
                {selectedEmployee ? selectedEmployee.name : "All Employees"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                  {
                    "bg-zinc-100": !selectedEmployee,
                  },
                )}
                onClick={() => {
                  setSelectedEmployee(null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    !selectedEmployee ? "opacity-100" : "opacity-0",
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
                      "bg-zinc-100":
                        selectedEmployee &&
                        selectedEmployee!.id === employee.id,
                    },
                  )}
                  onClick={() => {
                    setSelectedEmployee(employee);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selectedEmployee && selectedEmployee!.id === employee.id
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
                {sortOption.label}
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
                      "bg-zinc-100": sortOption.label === option.label,
                    },
                  )}
                  onClick={() => {
                    sortEmployees({ empRecords: filteredRecords!, option });
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      sortOption.label === option.label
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
                {selectedDept
                  ? DEPARTMENT_MAPPER[selectedDept]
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
                    "bg-zinc-100": !selectedDept,
                  },
                )}
                onClick={() => {
                  filterByDept(null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    !selectedDept ? "opacity-100" : "opacity-0",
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
                      "bg-zinc-100": department.value === selectedDept,
                    },
                  )}
                  onClick={() => {
                    filterByDept(department.value as Department);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      department.value === selectedDept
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
                {selectedStatus
                  ? EMPLOYEE_STATUS_MAPPER[selectedStatus]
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
                    "bg-zinc-100": !selectedStatus,
                  },
                )}
                onClick={() => {
                  setSelectedStatus(null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    !selectedStatus ? "opacity-100" : "opacity-0",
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
                      "bg-zinc-100": status.value === selectedStatus,
                    },
                  )}
                  onClick={() => {
                    setSelectedStatus(status.value as EmployeeStatus);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      status.value === selectedStatus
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
                {selectedTimeStatus
                  ? TIME_CATEGORIES_MAPPER[selectedTimeStatus]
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
                    "bg-zinc-100": !selectedTimeStatus,
                  },
                )}
                onClick={() => {
                  setSelectedTimeStatus(null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    !selectedTimeStatus ? "opacity-100" : "opacity-0",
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
                      "bg-zinc-100": category.value === selectedTimeStatus,
                    },
                  )}
                  onClick={() => {
                    setSelectedTimeStatus(category.value as TimeCategories);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      category.value === selectedTimeStatus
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
      <RecordsTable records={sortedRecords} />
    </MaxWidthWrapper>
  );
};
export default RecordsPage;
