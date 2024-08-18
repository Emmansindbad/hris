"use client";
import { cn } from "@/lib/utils";
import {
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
import { getEmpRecords } from "../actions";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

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
    queryFn: async () =>
      getEmpRecords({
        employeeId: "clzhawwl70001yjlfiha5y2ph",
      }) as Promise<EmployeeRecord[]>,
  });

  const [sortOption, setSortOption] = useState(
    SORT_DATES.options.find(
      (option) => option.value === searchParams.get("sort"),
    ) || SORT_DATES.options[1],
  );
  const [selectedProject, setSelectedProject] = useState<ProjectsAbbr | null>(
    (searchParams.get("project") as ProjectsAbbr) || null,
  );
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(
    (searchParams.get("activity") as Activity) || null,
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

  useEffect(() => {
    let filtered = records;
    const queries: { [key: string]: string } = {};
    queries["tab"] = "detailed-records";
    queries["sort"] = sortOption.value;

    if (selectedProject) {
      filtered = filtered!.filter((emp) => emp.project === selectedProject);
      queries["project"] = selectedProject;
    }
    if (selectedActivity) {
      filtered = filtered!.filter((emp) => emp.activity === selectedActivity);
      queries["activity"] = selectedActivity;
    }
    const query = new URLSearchParams(queries).toString();
    router.replace(pathname + "?" + query);

    setFilteredRecords((prev) => filtered);
  }, [sortOption, records, selectedProject, selectedActivity]);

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
      <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 justify-center items-start my-4">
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
      </div>
      <DetailedRecordsTable records={sortedRecords} />
    </MaxWidthWrapper>
  );
};

export default DetailedRecords;
