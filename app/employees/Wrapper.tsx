"use client";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  SORT,
  DEPARTMENT,
  DEPARTMENT_MAPPER,
} from "@/validators/option-validator";
import { Department } from "@prisma/client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ChevronsUpDown, Check, Loader2 } from "lucide-react";
import { useEffect } from "react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EmployeeWithInfo } from "@/models/Payroll";
import { useAllEmployees } from "@/hooks/useEmployees";

const EmployeeReport = ({ records }: { records: EmployeeWithInfo[] }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const initialParams = new URLSearchParams(searchParams.toString());
    if (!initialParams.has("sort")) {
      initialParams.set("sort", "alphabetically");
    }
    router.replace(pathname + "?" + initialParams.toString());
  }, []);

  const {
    data: employees,
    isLoading,
    isError,
  } = useAllEmployees({ initialData: records });
  const sortEmployees = ({
    empRecords,
    option,
  }: {
    empRecords: EmployeeWithInfo[];
    option: (typeof SORT.options)[number];
  }) => {
    if (!empRecords) return [];
    let sorted = empRecords;
    if (!sorted) return;
    switch (option.value) {
      case "alphabetically":
        sorted.sort((a, b) => a.name.localeCompare(b.name, "en"));
        break;
      case "hierarchy":
        break;
      case "date":
        sorted.sort((a, b) => b.hiredDate.getTime() - a.hiredDate.getTime());
        break;
    }
    return sorted;
  };

  const filterRecords = () => {
    let filteredRecords = employees;
    if (!filteredRecords) return [];
    if (searchParams.get("emp")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.id === searchParams.get("emp"),
      );
    }
    if (searchParams.get("dept")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.department === searchParams.get("dept"),
      );
    }
    if (searchParams.get("search")) {
      filteredRecords = filteredRecords.filter(
        (record) =>
          record.name.includes(searchParams.get("search")!) ||
          record.id.includes(searchParams.get("search")!),
      );
    }

    if (searchParams.get("sort")) {
      filteredRecords = sortEmployees({
        empRecords: filteredRecords as EmployeeWithInfo[],
        option:
          SORT.options.find(
            (option) => option.value === searchParams.get("sort"),
          ) ?? SORT.options[0],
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

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Employees Data</p>
      </div>
    );
  }
  if (isError) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">Error Loading Data</p>
      </div>
    );
  }

  return (
    <MaxWidthWrapper>
      <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-start my-5">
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
                {employees.find(
                  (record) => record?.id === searchParams.get("emp"),
                )?.name || "All Employees"}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <Command>
                <CommandInput placeholder="Search Employees" />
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-full justify-between"
              >
                {SORT.options.find(
                  (option) => option.value === searchParams.get("sort"),
                )?.label || "Sort By"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {SORT.options.map((option) => (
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
                {DEPARTMENT_MAPPER[searchParams.get("dept") as Department] ||
                  "Department"}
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
      </div>
      <Table className="font-semibold w-full">
        <TableHeader>
          <TableRow className="font-semibold">
            <TableHead className="">ID</TableHead>
            <TableHead className="">Name</TableHead>
            <TableHead className="">Job Title</TableHead>
            <TableHead className="">Hired Date</TableHead>
            <TableHead className="">Email</TableHead>
            <TableHead className="">Phone</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="">
          {filterRecords()!.map((emp) => {
            return (
              <TableRow key={emp.id}>
                <TableCell>{emp.id}</TableCell>
                <TableCell>{emp.name}</TableCell>
                <TableCell>{emp.jobTitle}</TableCell>
                <TableCell>
                  {emp.hiredDate.toISOString().substring(0, 10)}
                </TableCell>
                <TableCell>{emp.workEmail}</TableCell>
                <TableCell>{emp.EmployeeInfo?.mobile}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </MaxWidthWrapper>
  );
};
export default EmployeeReport;
