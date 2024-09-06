"use client";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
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
import { Check, ChevronsUpDown } from "lucide-react";
import { MONTHS, MONTHS_NUM_MAPPER } from "@/validators/option-validator";
import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/AuthStore";
import SalaryTable from "./SalaryTable";
import { EmployeeWithInfo, PayRollRecords } from "@/models/Payroll";

export const dynamic = "force-dynamic";

const SalaryReport = ({
  initialEmployees: employees,
  initialPayrolls: payrolls,
}: {
  initialEmployees: EmployeeWithInfo[];
  initialPayrolls: PayRollRecords[];
}) => {
  const admin = useAuthStore((state) => state.user?.isAdmin);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const initialParams = new URLSearchParams(searchParams.toString());
    if (!initialParams.has("tab") || initialParams.get("tab") !== "report") {
      if (admin) {
        initialParams.set("month", (new Date().getMonth() + 1).toString());
        initialParams.set("year", new Date().getFullYear().toString());
      } else {
        initialParams.delete("year");
        initialParams.delete("month");
      }
      initialParams.set("tab", "report");
      initialParams.delete("emp");
    }
    router.replace(pathname + "?" + initialParams.toString());
  }, []);

  const filterRecords = () => {
    let filteredRecords = payrolls;
    if (!filteredRecords) return [];
    if (searchParams.get("emp")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.employeeId === searchParams.get("emp"),
      );
    }
    if (searchParams.get("year")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.year === parseInt(searchParams.get("year")!),
      );
    }
    if (searchParams.get("month")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.month === parseInt(searchParams.get("month")!),
      );
    }
    if (!admin) {
      filteredRecords = filteredRecords.filter(
        (record) => record.employeeId === "S0000002",
      );
    }
    return filteredRecords as PayRollRecords[];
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
  return (
    <MaxWidthWrapper className="my-4">
      {admin && (
        <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 justify-center items-start my-6">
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
                      {Array.isArray(employees) &&
                        employees.map((emp) => (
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
                  {
                    MONTHS.options[
                      searchParams.get("month")
                        ? parseInt(searchParams.get("month")!) - 1
                        : new Date().getMonth()
                    ].label
                  }
                  <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {MONTHS.options.map((month) => {
                  return (
                    <DropdownMenuItem
                      key={month.value}
                      className={cn(
                        "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                        {
                          "bg-zinc-100":
                            parseInt(
                              searchParams.get("month") ||
                                new Date().getFullYear().toString(),
                            ) === MONTHS_NUM_MAPPER[month.value],
                        },
                      )}
                      onClick={() => {
                        updateSearchParams(
                          "month",
                          MONTHS_NUM_MAPPER[month.value].toString(),
                        );
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          parseInt(
                            searchParams.get("month") ||
                              new Date().getFullYear().toString(),
                          ) === MONTHS_NUM_MAPPER[month.value]
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                      {month.label}
                    </DropdownMenuItem>
                  );
                })}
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
                  {searchParams.get("year") || new Date().getFullYear()}
                  <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {[new Date().getFullYear() - 1, new Date().getFullYear()].map(
                  (year) => {
                    return (
                      <DropdownMenuItem
                        key={year}
                        className={cn(
                          "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                          {
                            "bg-zinc-100":
                              parseInt(
                                searchParams.get("year") ||
                                  new Date().getFullYear().toString(),
                              ) === year,
                          },
                        )}
                        onClick={() => {
                          updateSearchParams("year", year.toString());
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            parseInt(
                              searchParams.get("year") ||
                                new Date().getFullYear().toString(),
                            ) === year
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        {year}
                      </DropdownMenuItem>
                    );
                  },
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      )}
      <SalaryTable records={filterRecords()} />
    </MaxWidthWrapper>
  );
};

export default SalaryReport;
