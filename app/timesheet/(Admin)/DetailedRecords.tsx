"use client";
import { cn } from "@/lib/utils";
import { mkConfig, generateCsv, download } from "export-to-csv";
import {
  DEPARTMENT,
  DEPARTMENT_MAPPER,
  ACTIVITY_MAPPER,
  SORT_DATES,
  ACTIVITY,
} from "@/validators/option-validator";
import {
  Employee,
  EmployeeInfo,
  TimeRecord,
  Department,
  Activity,
  Project,
} from "@prisma/client";
import { Button } from "@/components/ui/button";
import { ChevronsUpDown, Check, Loader2 } from "lucide-react";
import { useEffect, useMemo } from "react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DetailedRecordsTable from "./DetailedRecordsTable";
import { useQueries } from "@tanstack/react-query";
import { getProjects, getRecords } from "../actions";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

type SimplifiedEmployee = {
  id: string;
  name: string;
};

const csvConfig = mkConfig({
  useKeysAsHeaders: true,
  filename: `${new Date(Date.now()).toString().substring(0, 15)} Records`,
  decimalSeparator: ",",
  title: `Employee Records for ${new Date(Date.now()).toString().substring(0, 15)}`,
  showTitle: true,
});

const DetailedRecords = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const initialParams = new URLSearchParams(searchParams.toString());
    if (
      !initialParams.has("tab") ||
      initialParams.get("tab") !== "detailed-records"
    ) {
      initialParams.delete("tab");
      initialParams.delete("sort");
      initialParams.delete("emp");
      initialParams.delete("dept");
      initialParams.delete("proj");
      initialParams.delete("act");
      initialParams.set("tab", "detailed-records");
    }
    if (!initialParams.has("sort")) {
      initialParams.set("sort", "descending");
    }
    router.replace(pathname + "?" + initialParams.toString());
  }, []);

  const queries = useQueries({
    queries: [
      {
        queryKey: ["detailed-records"],
        queryFn: async () => getRecords() as Promise<EmployeeRecord[]>,
      },
      {
        queryKey: ["projects-all"],
        queryFn: async () => getProjects() as Promise<Project[]>,
      },
    ],
  });

  const records = queries[0].data;
  const projects = queries[1].data;
  const loading = queries.some((query) => query.isLoading);
  const error = queries.some((query) => query.isError);

  const sortEmployees = ({
    empRecords,
    option,
  }: {
    empRecords: EmployeeRecord[] | undefined;
    option: { label: string; value: string };
  }) => {
    if (!empRecords) return [];
    let sorted = empRecords;
    if (!sorted) return;
    switch (option.value) {
      case "descending":
        sorted.sort((a, b) => b.incremental - a.incremental);
        break;
      case "ascending":
        sorted.sort((a, b) => a.incremental - b.incremental);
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

  if (loading) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Employees Data</p>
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

  const formatMinutes = (minutes: number) => {
    return ":" + minutes.toString().padStart(2, "0");
  };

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
    if (searchParams.get("proj")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.projectId === searchParams.get("proj"),
      );
    }
    if (searchParams.get("act")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.activity === searchParams.get("act"),
      );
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

  if (!records) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">No Data Found</p>
      </div>
    );
  }

  const csvRecords = records
    .sort((a, b) => b.incremental - a.incremental)
    .map((record) => {
      return {
        ID: record.id,
        order: record.incremental,
        StartTime: record.startTime
          ? record.startTime
              .toISOString()
              .replace("T", " ")
              .replace("Z", "")
              .replace(/\.[0-9]{3}/, "")
          : "",
        EndTime: record.endTime
          .toISOString()
          .replace("T", " ")
          .replace("Z", "")
          .replace(/\.[0-9]{3}/, ""),
        Email: record.employee.EmployeeInfo.email,
        Employee: record.employee.name,
        Work_Type:
          projects!.find((project) => project.id === record.projectId)?.name ||
          "Non-Project",
        // Department: DEPARTMENT_MAPPER[record.employee.department],
        Project: projects!.find((project) => project.id === record.projectId)
          ?.name,
        Activity: ACTIVITY_MAPPER[record.activity],
        Hours: Math.floor(record.hours),
        // Pad the minutes to show as .00
        Minutes: formatMinutes(
          Math.floor((record.hours - Math.floor(record.hours)) * 60),
        ),
        Task_Owner: projects!.find((project) => project.id === record.projectId)
          ?.name
          ? record.employee.name
          : "",

        Description: record.details,
      };
    });
  const csv = generateCsv(csvConfig)(csvRecords);

  return (
    <MaxWidthWrapper>
      <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 justify-center items-start my-4">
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
                      "bg-zinc-100": option.value === searchParams.get("sort"),
                    },
                  )}
                  onClick={() => {
                    updateSearchParams("sort", option.value);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      option.value === searchParams.get("sort")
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
                {searchParams.get("proj")
                  ? projects!
                      .find(
                        (project) => project.id === searchParams.get("proj"),
                      )
                      ?.name.substring(0, 25) + "..."
                  : "All Projects"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <ScrollArea className="w-[200px] h-[180px]">
                <DropdownMenuItem
                  key={"all"}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                    {
                      "bg-zinc-100": !searchParams.get("proj"),
                    },
                  )}
                  onClick={() => {
                    updateSearchParams("proj", null);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      !searchParams.get("proj") ? "opacity-100" : "opacity-0",
                    )}
                  />
                  All Projects
                </DropdownMenuItem>

                {projects!.map((project) => (
                  <DropdownMenuItem
                    key={project.id}
                    className={cn(
                      "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100 justify-start",
                      {
                        "bg-zinc-100": project.id === searchParams.get("proj"),
                      },
                    )}
                    onClick={() => {
                      updateSearchParams("proj", project.id);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        searchParams.get("proj") === project.id
                          ? "opacity-100"
                          : "opacity-0",
                      )}
                    />
                    {project.name}
                  </DropdownMenuItem>
                ))}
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
                {searchParams.get("act")
                  ? ACTIVITY_MAPPER[searchParams.get("act") as Activity]
                  : "All Activities"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                  {
                    "bg-zinc-100": !searchParams.get("act"),
                  },
                )}
                onClick={() => {
                  updateSearchParams("act", null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    !searchParams.get("act") ? "opacity-100" : "opacity-0",
                  )}
                />
                All Activities
              </DropdownMenuItem>
              {ACTIVITY.options.map((activity) => (
                <DropdownMenuItem
                  key={activity.value}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100 justify-start",
                    {
                      "bg-zinc-100": searchParams.get("act") === activity.value,
                    },
                  )}
                  onClick={() => {
                    updateSearchParams("act", activity.value);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      searchParams.get("act") === activity.value
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                  {ACTIVITY_MAPPER[activity.value as Activity]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Button onClick={() => download(csvConfig)(csv)}>Downloads CSV</Button>
      </div>
      <DetailedRecordsTable records={filterRecords()} projects={projects!} />
    </MaxWidthWrapper>
  );
};

export default DetailedRecords;
