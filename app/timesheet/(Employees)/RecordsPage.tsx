"use client";
import { cn } from "@/lib/utils";
import {
  SORT_DATES,
  TIME_CATEGORIES,
  TIME_CATEGORIES_MAPPER,
} from "@/validators/option-validator";
import { Employee, EmployeeInfo, EmployeeStatus } from "@prisma/client";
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
import { useQuery } from "@tanstack/react-query";
import { getRecordsEmployeeGroupByDate } from "../actions";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type GroupByEmployee = {
  id: string;
  employee: Employee & { EmployeeInfo: EmployeeInfo };
  hours: number;
  date: Date;
};

type TimeCategories = "satisfactory" | "unsatisfactory" | "excellent";

const RecordsPage = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const {
    data: records,
    isLoading: recordsByEmployeeLoading,
    isError: recordsByEmployeeError,
  } = useQuery({
    queryKey: ["recordsByEmployee"],
    queryFn: async () =>
      getRecordsEmployeeGroupByDate({
        employeeId: "clzhawwl70001yjlfiha5y2ph",
      }) as Promise<GroupByEmployee[]>,
  });

  const [sortOption, setSortOption] = useState(
    SORT_DATES.options.find(
      (option) => option.value === searchParams.get("sort"),
    ) || SORT_DATES.options[1],
  );
  const [selectedTimeStatus, setSelectedTimeStatus] =
    useState<TimeCategories | null>(
      (searchParams.get("time_status") as TimeCategories) || null,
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

  useEffect(() => {
    let filtered = records;
    const queryParams: { [key: string]: string } = {};
    queryParams["tab"] = "record-view";
    queryParams["sort"] = sortOption.value;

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

    const queries = new URLSearchParams(queryParams);
    router.replace(pathname + "?" + queries.toString());

    setFilteredRecords((prev) => filtered);
  }, [sortOption, records, selectedTimeStatus]);

  const sortedRecords = useMemo(() => {
    return sortEmployees({ empRecords: filteredRecords, option: sortOption });
  }, [filteredRecords, sortOption]);

  if (recordsByEmployeeLoading) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Employees Data</p>
      </div>
    );
  }

  if (!filteredRecords) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Employees Data</p>
      </div>
    );
  }

  if (recordsByEmployeeError) {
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
