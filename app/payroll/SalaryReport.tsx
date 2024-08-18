"use client";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown } from "lucide-react";
import { MONTHS, MONTHS_NUM_MAPPER } from "@/validators/option-validator";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
const SalaryReport = () => {
  const [currYear, setCurrYear] = useState(new Date().getFullYear());
  const [currMonth, setCurrMonth] = useState(new Date().getMonth());
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    router.replace(`${pathname}?tab=report`);
  }, [pathname]);

  return (
    <MaxWidthWrapper className="my-4">
      <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 justify-center items-start my-6">
        <div className="relative flex flex-col gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-full justify-between"
              >
                Jaafar Al Muallim
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                  {
                    // "bg-zinc-100": !selectedEmployee,
                  },
                )}
                // onClick={() => {
                //   setSelectedEmployee(null);
                // }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    // !selectedEmployee ? "opacity-100" : "opacity-0",
                  )}
                />
                Jaafar Al Muallim
              </DropdownMenuItem>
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
                {MONTHS.options[new Date().getMonth()].label}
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
                          currMonth === MONTHS_NUM_MAPPER[month.value],
                      },
                    )}
                    onClick={() => {
                      setCurrMonth(MONTHS_NUM_MAPPER[month.value]);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        currMonth === MONTHS_NUM_MAPPER[month.value]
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
                {new Date().getFullYear()}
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
                          "bg-zinc-100": currYear === year,
                        },
                      )}
                      onClick={() => {
                        setCurrYear(year);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          currYear === year ? "opacity-100" : "opacity-0",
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
      <Table className="font-semibold w-full">
        <TableHeader>
          <TableRow className="font-semibold">
            <TableHead className="">Name</TableHead>
            <TableHead className="">Basic Pay</TableHead>
            <TableHead className="">Salary</TableHead>
            <TableHead className="">Deduction</TableHead>
            <TableHead className="">Net Pay</TableHead>
            <TableHead className="">View Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="">Al Muallim, Jaafar</TableCell>
            <TableCell className="">3$ / hr</TableCell>
            <TableCell className="">400 SAR</TableCell>
            <TableCell className="">0 SAR</TableCell>
            <TableCell className="">400 SAR</TableCell>
            <TableCell className="">
              <Button>Details</Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </MaxWidthWrapper>
  );
};

export default SalaryReport;
