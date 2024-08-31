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
import { Department, EmployeeInfo, Employee } from "@prisma/client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronsUpDown, Check, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { useQuery } from "@tanstack/react-query";
import { getAllEmployees } from "./actions";

type EmployeeWithInfo = EmployeeInfo & { employee: Employee };

const Page = () => {
  const [sortOption, setSortOption] = useState(SORT.options[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);
  const [filteredEmp, setFilteredEmp] = useState<
    EmployeeWithInfo[] | undefined
  >([]);

  const {
    data: employees,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["employeesPage"],
    queryFn: async () => {
      const data = getAllEmployees();

      setFilteredEmp(await data);
      return data;
    },
    refetchInterval: 1000,
  });

  const sortEmployees = ({
    employees,
    option,
  }: {
    employees: EmployeeWithInfo[];
    option: { label: string; value: string };
  }) => {
    setSortOption(option);
    let sorted = employees;
    if (!sorted) return;
    switch (option.value) {
      case "alphabetically":
        sorted.sort((a, b) =>
          a.employee.name.localeCompare(b.employee.name, "en"),
        );
        break;
      case "hierarchy":
        break;
      case "date":
        sorted.sort(
          (a, b) =>
            b.employee.hiredDate.getTime() - a.employee.hiredDate.getTime(),
        );
        break;
    }
    return sorted;
  };

  const filterByDept = (selectedDept: Department | null) => {
    setSelectedDept(selectedDept);
    if (!selectedDept) {
      setFilteredEmp((_) => filteredEmp);
      return;
    }

    const filtered = filteredEmp!.filter(
      (emp) => emp.employee.department === selectedDept,
    );
    setFilteredEmp((prev) => filtered);
  };

  useEffect(() => {
    let filtered = employees;

    if (searchQuery) {
      filtered = filtered!.filter(
        (emp) =>
          emp.employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          emp.id.toString().includes(searchQuery) ||
          emp.employee.id.toString().includes(searchQuery),
      );
    }

    if (selectedDept) {
      filtered = filtered!.filter(
        (emp) => emp.employee.department === selectedDept,
      );
    }

    setFilteredEmp(filtered);
  }, [selectedDept, searchQuery, sortOption, employees]);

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
        <Input
          type="text"
          placeholder="Search by name or ID"
          className={cn(
            "flex text-sm gap-1 w-48 items-center p-1.5 cursor-default bg-white",
          )}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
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
              {SORT.options.map((option) => (
                <DropdownMenuItem
                  key={option.label}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100 justify-start",
                    {
                      "bg-zinc-100": sortOption.label === option.label,
                    },
                  )}
                  onClick={() => {
                    sortEmployees({ employees: filteredEmp!, option });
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
          {filteredEmp &&
            !isLoading &&
            filteredEmp!.map((employee) => {
              const emp = employee.employee;
              return (
                <TableRow key={emp.id}>
                  <TableCell>{emp.id}</TableCell>
                  <TableCell>{emp.name}</TableCell>
                  <TableCell>{emp.jobTitle}</TableCell>
                  <TableCell>
                    {emp.hiredDate.toISOString().substring(0, 10)}
                  </TableCell>
                  <TableCell>{emp.workEmail}</TableCell>
                  <TableCell>{employee.mobile}</TableCell>
                </TableRow>
              );
            })}
        </TableBody>
      </Table>
    </MaxWidthWrapper>
  );
};

export default Page;
