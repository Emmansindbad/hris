"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { MONTHS, MONTHS_NUM_MAPPER } from "@/validators/option-validator";
import { Check, ChevronsUpDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { PayRoll } from "@prisma/client";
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
import PayrollDetails from "./PayrollDetails";
import { EmployeeWithInfo } from "@/models/Payroll";

const PaySlip = ({
  initialEmployees: employees,
  initialPayrolls: payrolls,
}: {
  initialEmployees: EmployeeWithInfo[];
  initialPayrolls: PayRoll[];
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const initialParams = new URLSearchParams(searchParams.toString());
    if (!initialParams.has("tab") || initialParams.get("tab") !== "payslip") {
      initialParams.set("tab", "payslip");
      if (employees && employees.length > 0) {
        initialParams.set("emp", employees[0].id);
      }
      if (
        initialParams.get("month") === null ||
        !parseInt(initialParams.get("month")!)
      ) {
        initialParams.set("month", (new Date().getMonth() + 2).toString());
      }
      if (
        initialParams.get("year") === null ||
        !parseInt(initialParams.get("year")!)
      ) {
        initialParams.set("year", new Date().getFullYear().toString());
      }
    }
    router.replace(pathname + "?" + initialParams.toString(), {
      scroll: false,
    });
  }, [employees]);

  const updateSearchParams = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    router.replace(pathname + "?" + newParams.toString(), { scroll: false });
  };

  if (!employees || !payrolls) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">No data found</p>
      </div>
    );
  }

  return (
    <div className="">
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
                  <CommandEmpty>Select Employee</CommandEmpty>
                  <CommandGroup>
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
                          searchParams.get("month") ===
                          MONTHS_NUM_MAPPER[month.value].toString(),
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
                        searchParams.get("month") ===
                          MONTHS_NUM_MAPPER[month.value].toString()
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
                            searchParams.get("year") === year.toString(),
                        },
                      )}
                      onClick={() => {
                        updateSearchParams("year", year.toString());
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          searchParams.get("year") === year.toString()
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
      <PayrollDetails
        employee={
          employees?.find(
            (emp) => emp.id === searchParams.get("emp"),
          )! as EmployeeWithInfo
        }
        payrollRecord={
          payrolls?.find(
            (payroll) =>
              payroll.employeeId === searchParams.get("emp") &&
              payroll.month.toString() === searchParams.get("month") &&
              payroll.year.toString() === searchParams.get("year"),
          )!
        }
      />
    </div>
  );
};

export default PaySlip;
