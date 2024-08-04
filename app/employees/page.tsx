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
import { ChevronsUpDown, Check } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { EmployeeWithInfo } from "@/models/Employee";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";

const Page = ({ employees }: { employees: EmployeeWithInfo[] }) => {
  const [sortOption, setSortOption] = useState(SORT.options[0]);
  const [filteredEmp, setFilteredEmp] = useState<EmployeeWithInfo[]>(employees);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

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
        sorted.sort((a, b) => a.info.name.localeCompare(b.info.name, "en"));
        break;
      case "hierarchy":
        break;
      case "date":
        sorted.sort((a, b) => a.hiredDate.getTime() - b.hiredDate.getTime());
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

    const filtered = filteredEmp.filter(
      (emp) => emp.department === selectedDept,
    );

    setFilteredEmp((prev) => filtered);
  };

  useEffect(() => {
    let filtered = employees;

    if (searchQuery) {
      filtered = filtered.filter(
        (emp) =>
          emp.info.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          emp.id.toString().includes(searchQuery),
      );
    }

    if (selectedDept) {
      filtered = filtered.filter((emp) => emp.department === selectedDept);
    }

    setFilteredEmp(filtered);
  }, [selectedDept, searchQuery, sortOption]);

  const sortedEmployees = useMemo(
    () => sortEmployees({ employees: employees, option: sortOption }),
    [filteredEmp, sortOption],
  );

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
                    setSortOption(option);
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
        <TableBody className="">{/*HERE IS SORTED EMP*/}</TableBody>
      </Table>
    </MaxWidthWrapper>
  );
};

export default Page;
