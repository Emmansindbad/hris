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
import { Department, Activity, Project } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { ChevronsUpDown, Check } from "lucide-react";
import { useEffect, useMemo } from "react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DetailedRecordsTable from "./DetailedRecordsTable";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EmployeeRecord, SimplifiedEmployee } from "@/models/Timesheet";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

const csvConfig = mkConfig({
  useKeysAsHeaders: true,
  filename: `${new Date(Date.now()).toString().substring(0, 15)} Records`,
  decimalSeparator: ",",
  title: `Employee Records for ${new Date(Date.now()).toString().substring(0, 15)}`,
  showTitle: true,
});

const DetailedRecords = ({
  initialRecords: records,
  initialProjects: projects,
}: {
  initialRecords: EmployeeRecord[];
  initialProjects: Project[];
}) => {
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
  }, [router, pathname, searchParams]);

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
        empRecords: filteredRecords as EmployeeRecord[],
        option: SORT_DATES.options.find(
          (option) => option.value === searchParams.get("sort"),
        )!,
      })!;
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

  if (!records || records.length === 0) {
    return (
      <MaxWidthWrapper>
        <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
          <p className="text-black/80 text-2xl">No Data Found</p>
          <p className="text-black/60 text-lg">Database not connected or no records available</p>
        </div>
      </MaxWidthWrapper>
    );
  }

  const csvRecords = records && records.length > 0
    ? records
        .sort((a, b) => b.date.getTime() - a.date.getTime())
        .map((record) => {
          return {
            ID: record.id,
            StartTime: record.startTime
              ? record.startTime
                  .toISOString()
                  .replace("T", " ")
                  .replace("Z", "")
                  .replace(/\.[0-9]{3}/, "")
              : "",
            EndTime: record.endTime
              ? record.endTime
                  .toISOString()
                  .replace("T", " ")
                  .replace("Z", "")
                  .replace(/\.[0-9]{3}/, "")
              : "",
            Email: record.employee?.EmployeeInfo?.email || "",
            Employee: record.employee?.name || "",
            Work_Type:
              projects && projects.find((project) => project.id === record.projectId)?.name ||
              "Non-Project",
            Project: projects && projects.find((project) => project.id === record.projectId)
              ?.name || "",
            Activity: ACTIVITY_MAPPER[record.activity] || "",
            Hours: Math.floor(record.hours || 0),
            Minutes: formatMinutes(
              Math.floor((record.hours - Math.floor(record.hours || 0)) * 60),
            ),
            Task_Owner: projects && projects.find((project) => project.id === record.projectId)
              ?.name
              ? record.employee?.name || ""
              : "",
            Description: record.details || "",
          };
        })
    : [];
  const csv = generateCsv(csvConfig)(csvRecords);

  return (
    <MaxWidthWrapper>
      <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 justify-center items-start my-4">
        <div className="relative flex flex-col gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className={cn(
                  "w-[200px] justify-between",
                  !searchParams.get("emp") && "text-muted-foreground",
                )}
              >
                {records.find(
                  (record) => record.employee.id === searchParams.get("emp"),
                )?.employee.name || "All Employees"}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <Command>
                <CommandInput placeholder="Search Employee..." />
                <CommandList>
                  <CommandEmpty>All Employees</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value="All Employees"
                      key="all"
                      onSelect={() => {
                        updateSearchParams("emp", null);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          !searchParams.get("emp")
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                      All Employees
                    </CommandItem>
                    {employees.map((emp) => (
                      <CommandItem
                        value={emp.name}
                        key={emp.id}
                        onSelect={() => {
                          updateSearchParams("emp", emp.id);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            emp.id === searchParams.get("emp")
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        {emp.name}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
        <div className="relative flex flex-col gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className={cn(
                  "w-[200px] justify-between overflow-ellipsis",
                  !searchParams.get("proj") && "text-muted-foreground",
                )}
              >
                {projects.find((proj) => proj.id === searchParams.get("proj"))
                  ?.name?.length! > 20
                  ? projects
                      .find((proj) => proj.id === searchParams.get("proj"))
                      ?.name.substring(0, 20) + "..."
                  : projects.find(
                      (proj) => proj.id === searchParams.get("proj"),
                    )?.name || "All Projects"}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <Command>
                <CommandInput placeholder="Search language..." />
                <CommandList>
                  <CommandEmpty>All Projects</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value="All Projects"
                      key="all"
                      onSelect={() => {
                        updateSearchParams("proj", null);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          !searchParams.get("proj")
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                      All Projects
                    </CommandItem>
                    {projects.map((project) => (
                      <CommandItem
                        value={project.name}
                        key={project.id}
                        onSelect={() => {
                          updateSearchParams("proj", project.id);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            project.id === searchParams.get("proj")
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        {project.name}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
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
