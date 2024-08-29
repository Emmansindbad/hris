"use client";
import { cn } from "@/lib/utils";
import {
  ACTIVITY_MAPPER,
  SORT_DATES,
  ACTIVITY,
} from "@/validators/option-validator";
import {
  Employee,
  EmployeeInfo,
  TimeRecord,
  Activity,
  Project,
} from "@prisma/client";
import { Button } from "@/components/ui/button";
import { ChevronsUpDown, Check, Loader2 } from "lucide-react";
import { useEffect } from "react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DetailedRecordsTable from "./DetailedRecordsTable";
import { useQueries, useQuery } from "@tanstack/react-query";
import { getEmpRecords, getProjects } from "../actions";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

const DetailedRecords = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queries = useQueries({
    queries: [
      {
        queryKey: ["recordsDetailed-TS-Emp"],
        queryFn: async () =>
          getEmpRecords({
            employeeId: "clzhawwl70001yjlfiha5y2ph",
          }) as Promise<EmployeeRecord[]>,
        staleTime: 0,
      },
      {
        queryKey: ["projects-all-TS-Emp"],
        queryFn: async () => getProjects() as Promise<Project[]>,
        staleTime: 0,
      },
    ],
  });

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

  const updateSearchParams = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    router.replace(pathname + "?" + newParams.toString());
  };

  const filterRecords = () => {
    let filteredRecords = records;
    if (!filteredRecords) return [];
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

  if (!records) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">No Data Found</p>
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
      </div>
      <DetailedRecordsTable records={filterRecords()} projects={projects!} />
    </MaxWidthWrapper>
  );
};

export default DetailedRecords;
