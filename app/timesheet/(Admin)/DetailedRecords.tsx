"use client";
import { cn } from "@/lib/utils";
import { mkConfig, generateCsv, download } from "export-to-csv";
import {
  DEPARTMENT,
  DEPARTMENT_MAPPER,
  PROJECT_MAPPER,
  ACTIVITY_MAPPER,
  SORT_DATES,
  PROJECT,
  ACTIVITY,
} from "@/validators/option-validator";
import {
  Employee,
  EmployeeInfo,
  TimeRecord,
  Department,
  ProjectsAbbr,
  Activity,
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
import DetailedRecordsTable from "./DetailedRecordsTable";
import { useQuery } from "@tanstack/react-query";
import { getRecords } from "../actions";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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

  const {
    data: records,
    isLoading: recordsLoading,
    isError: recordsError,
  } = useQuery({
    queryKey: ["records"],
    queryFn: async () => getRecords() as Promise<EmployeeRecord[]>,
  });
  const [sortOption, setSortOption] = useState(
    SORT_DATES.options.find(
      (option) => option.value === searchParams.get("sort"),
    ) || SORT_DATES.options[1],
  );
  const [selectedDept, setSelectedDept] = useState<Department | null>(
    searchParams.get("dept") as Department | null,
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
  const [selectedProject, setSelectedProject] = useState<ProjectsAbbr | null>(
    searchParams.get("proj") as ProjectsAbbr | null,
  );
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(
    searchParams.get("act") as Activity | null,
  );
  const [filteredRecords, setFilteredRecords] = useState<
    EmployeeRecord[] | undefined
  >(records);

  const sortEmployees = ({
    empRecords,
    option,
  }: {
    empRecords: EmployeeRecord[] | undefined;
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
    const queryParams: { [key: string]: string } = {};
    queryParams["tab"] = "detailed-records";

    let filtered = records;

    if (selectedDept) {
      filtered = filtered!.filter(
        (emp) => emp.employee.department === selectedDept,
      );
      queryParams["dept"] = selectedDept;
    }
    if (selectedEmployee) {
      filtered = filtered!.filter(
        (emp) => emp.employee.id === selectedEmployee.id,
      );
      queryParams["emp"] = selectedEmployee.id;
    }
    if (selectedProject) {
      console.log(selectedProject);
      filtered = filtered!.filter((emp) => emp.project === selectedProject);
      queryParams["proj"] = selectedProject;
    }
    if (selectedActivity) {
      filtered = filtered!.filter((emp) => emp.activity === selectedActivity);
      queryParams["act"] = selectedActivity;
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
    selectedProject,
    selectedActivity,
  ]);

  const sortedOnly = useMemo(() => {
    return sortEmployees({ empRecords: records, option: sortOption });
  }, [filteredRecords, sortOption]);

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

  const formatMinutes = (minutes: number) => {
    return ":" + minutes.toString().padStart(2, "0");
  };

  const csvRecords = sortedOnly
    ? sortedOnly.map((record) => {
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
            PROJECT_MAPPER[record.project] !== "Non-Project"
              ? "Project"
              : "Non-Project",
          // Department: DEPARTMENT_MAPPER[record.employee.department],
          Project: PROJECT_MAPPER[record.project],
          Activity: ACTIVITY_MAPPER[record.activity],
          Hours: Math.floor(record.hours),
          // Pad the minutes to show as .00
          Minutes: formatMinutes(
            Math.floor((record.hours - Math.floor(record.hours)) * 60),
          ),
          Task_Owner:
            PROJECT_MAPPER[record.project] === "Non-Project"
              ? record.employee.name
              : "",
          Description: record.details,
        };
      })
    : [];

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
                    "bg-zinc-100": selectedDept === null,
                  },
                )}
                onClick={() => {
                  filterByDept(null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    selectedDept === null ? "opacity-100" : "opacity-0",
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
                {selectedProject
                  ? PROJECT_MAPPER[selectedProject]
                  : "All Projects"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                  {
                    "bg-zinc-100": !selectedProject,
                  },
                )}
                onClick={() => {
                  setSelectedProject(null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    !selectedProject ? "opacity-100" : "opacity-0",
                  )}
                />
                All Projects
              </DropdownMenuItem>

              {PROJECT.options.map((project) => (
                <DropdownMenuItem
                  key={project.value}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100 justify-start",
                    {
                      "bg-zinc-100":
                        selectedProject && selectedProject === project.value,
                    },
                  )}
                  onClick={() => {
                    setSelectedProject(project.value as ProjectsAbbr);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selectedProject && selectedProject === project.value
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                  {PROJECT_MAPPER[project.value as ProjectsAbbr]}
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
                {selectedActivity
                  ? ACTIVITY_MAPPER[selectedActivity]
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
                    "bg-zinc-100": !selectedActivity,
                  },
                )}
                onClick={() => {
                  setSelectedActivity(null);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    !selectedActivity ? "opacity-100" : "opacity-0",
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
                      "bg-zinc-100":
                        selectedActivity && selectedActivity === activity.value,
                    },
                  )}
                  onClick={() => {
                    setSelectedActivity(activity.value as Activity);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selectedActivity && selectedActivity === activity.value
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
      <DetailedRecordsTable records={sortedRecords} />
    </MaxWidthWrapper>
  );
};

export default DetailedRecords;
