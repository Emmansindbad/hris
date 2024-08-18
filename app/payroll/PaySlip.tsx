"use client";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { MONTHS, MONTHS_NUM_MAPPER } from "@/validators/option-validator";
import { Check, ChevronsUpDown } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
const PaySlip = () => {
  const [editMode, setEditMode] = useState(false);
  const [currYear, setCurrYear] = useState(new Date().getFullYear());
  const [currMonth, setCurrMonth] = useState(new Date().getMonth());
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    router.replace(`${pathname}?tab=payslip`);
  }, [pathname]);

  return (
    <div className="">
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
      <div className="grid grid-cols-3 gap-8">
        <Card className={cn("w-[350px]")}>
          <CardHeader>
            <CardTitle>Employee Details</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">Unique ID</p>
              <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    cvlksdjfklsdjfskldjfdksl
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">Name</p>
              <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Al Muallim, Jaafar M
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">Bank Account</p>
              <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">1234567890</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">Salary Rate</p>
              <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    $1000 / Month
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className={cn("w-[350px]")}>
          <CardHeader>
            <CardTitle>Payroll Details</CardTitle>
            <CardDescription></CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex justify-between items-center gap-4">
              <div className="flex flex-col w-full">
                <p className="text-sm text-muted-foreground">Income</p>
                <div className=" flex items-center space-x-4 rounded-xl border w-full">
                  {editMode ? (
                    <Input
                      type="text"
                      className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                      defaultValue="1000"
                    />
                  ) : (
                    <div className="flex-1 space-y-1 px-4 py-4">
                      <p className="text-sm font-medium leading-none">$1000</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col w-full">
                <p className="text-sm text-muted-foreground">Rate</p>
                <div className=" flex items-center space-x-4 rounded-xl border w-full">
                  {editMode ? (
                    <Input
                      type="text"
                      className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                      defaultValue="1000"
                    />
                  ) : (
                    <div className="flex-1 space-y-1 px-4 py-4">
                      <p className="text-sm font-medium leading-none">$1000</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center gap-4">
              <div className="flex flex-col w-full">
                <p className="text-sm text-muted-foreground">No. Of Days</p>
                <div className=" flex items-center space-x-4 rounded-xl border w-full">
                  {editMode ? (
                    <Input
                      type="text"
                      className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                      defaultValue="30"
                    />
                  ) : (
                    <div className="flex-1 space-y-1 px-4 py-4">
                      <p className="text-sm font-medium leading-none">
                        30 day(s)
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col w-full">
                <p className="text-sm text-muted-foreground">Total Hours</p>
                <div className=" flex items-center space-x-4 rounded-xl border w-full">
                  {editMode ? (
                    <Input
                      type="text"
                      className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                      defaultValue="240"
                    />
                  ) : (
                    <div className="flex-1 space-y-1 px-4 py-4">
                      <p className="text-sm font-medium leading-none">240 hr</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center gap-4">
              <div className="flex flex-col w-full">
                <p className="text-sm text-muted-foreground">
                  GOSI / Allowance
                </p>
                <div className=" flex items-center space-x-4 rounded-xl border w-full">
                  {editMode ? (
                    <Input
                      type="text"
                      className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                      defaultValue="1000"
                    />
                  ) : (
                    <div className="flex-1 space-y-1 px-4 py-4">
                      <p className="text-sm font-medium leading-none">$1000</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col w-full">
                <p className="text-sm text-muted-foreground">Overtime</p>
                <div className=" flex items-center space-x-4 rounded-xl border w-full">
                  {editMode ? (
                    <Input
                      type="text"
                      className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                      defaultValue="1000"
                    />
                  ) : (
                    <div className="flex-1 space-y-1 px-4 py-4">
                      <p className="text-sm font-medium leading-none">$1000</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col text-start justify-start items-start gap-3">
            <p className="text-muted-foreground text-md">Total Gross</p>
            <p className="font-medium leading-none text-xl text-green-600">
              $1000
            </p>
          </CardFooter>
        </Card>

        <Card className={cn("w-[350px]")}>
          <CardHeader>
            <CardTitle>Deductions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">Cash Advance</p>
              <div className="flex items-center space-x-4 rounded-xl border w-full">
                {editMode ? (
                  <Input
                    type="text"
                    className="w-full border-none px-4 py-2 bg-transparent text-sm font-medium"
                    defaultValue="1000"
                  />
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">$1000</p>
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">
                Remaining Cash Advance
              </p>
              <div className="flex items-center space-x-4 rounded-xl border w-full">
                {editMode ? (
                  <Input
                    type="text"
                    className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                    defaultValue="1000"
                  />
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">$1000</p>
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">Other Deductions</p>
              <div className="flex items-center space-x-4 rounded-xl border w-full">
                {editMode ? (
                  <Input
                    type="text"
                    className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                    defaultValue="1000"
                  />
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">$1000</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col text-start justify-start items-start gap-3">
            <p className="text-muted-foreground text-md">Total Deduction</p>
            <p className="font-medium leading-none text-xl text-red-600">
              - $1000
            </p>
          </CardFooter>
        </Card>
        <Card className={cn("w-[350px]")}>
          <CardHeader>
            <CardTitle>ESOP</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">
                Accumulated Cost (SAR)
              </p>
              <div className="flex items-center space-x-4 rounded-xl border w-full">
                {editMode ? (
                  <div className="flex items-center space-x-4 rounded-xl border w-full">
                    <Input
                      type="text"
                      className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                      defaultValue="3750"
                    />
                  </div>
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">3750 SAR</p>
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">Committed Equity</p>
              <div className="flex items-center space-x-4 rounded-xl border w-full">
                {editMode ? (
                  <Input
                    type="text"
                    className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                    defaultValue="1000"
                  />
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">XX</p>
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">Vested Equity</p>
              <div className="flex items-center space-x-4 rounded-xl border w-full">
                {editMode ? (
                  <Input
                    type="text"
                    className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                    defaultValue="1000"
                  />
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">XX</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className={cn("w-full col-span-2 grow")}>
          <CardHeader>
            <CardTitle>Net Income</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">SAR</p>
              <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">3750 SAR</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">USD</p>
              <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">$1000</p>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex text-start justify-start items-start gap-4">
            <Button
              className={buttonVariants({
                className: "w-full bg-green-600",
                variant: "default",
              })}
            >
              Save
            </Button>
            {editMode ? (
              <Button
                className={buttonVariants({
                  className: "w-full bg-yellow-600",
                  variant: "destructive",
                })}
                onClick={() => setEditMode(false)}
              >
                Cancel
              </Button>
            ) : (
              <Button
                className={buttonVariants({
                  className: "w-full bg-yellow-600",
                  variant: "default",
                })}
                onClick={() => setEditMode(true)}
              >
                Edit
              </Button>
            )}
            <Button
              className={buttonVariants({
                className: "w-full bg-blue-600",
                variant: "default",
              })}
            >
              New
            </Button>
            <Button
              className={buttonVariants({
                className: "w-full",
                variant: "default",
              })}
            >
              Generate Pay Slip
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default PaySlip;
