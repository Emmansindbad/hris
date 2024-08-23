import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn, convertCurrency, lastFirst } from "@/lib/utils";
import { PayRoll } from "@prisma/client";
import { useState } from "react";
import { EmployeeWithInfo } from "./PaySlip";

const PayrollDetails = ({
  employee,
  payrollRecord,
}: {
  employee: EmployeeWithInfo;
  payrollRecord: PayRoll | null;
}) => {
  const [editMode, setEditMode] = useState(false);

  if (!payrollRecord) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center my-24">
        <p className="text-black/80 text-2xl">
          No Record Exists For {employee.name} in this month
        </p>
      </div>
    );
  }

  return (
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
                  {employee.id}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full">
            <p className="text-sm text-muted-foreground">Name</p>
            <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  {lastFirst(employee.name)}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full">
            <p className="text-sm text-muted-foreground">Bank Account</p>
            <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  {employee.EmployeeInfo.bankAccount}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full">
            <p className="text-sm text-muted-foreground">Salary Rate</p>
            <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  {employee.payRate} / {employee.payFrequency}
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
                    defaultValue={
                      payrollRecord.salary +
                      (payrollRecord.remaining || 0) +
                      (payrollRecord.otherDeductions ||
                        0 + (payrollRecord.advances || 0))
                    }
                  />
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">
                      $
                      {payrollRecord.salary +
                        (payrollRecord.remaining || 0) +
                        (payrollRecord.otherDeductions || 0) +
                        (payrollRecord.advances || 0)}
                    </p>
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
                    defaultValue={employee.payRate}
                  />
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">
                      ${employee.payRate}
                    </p>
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
                    defaultValue={payrollRecord.days || 0}
                  />
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">
                      {payrollRecord.days || 0} day(s)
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
                    defaultValue={payrollRecord.hours || 0}
                  />
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">
                      {payrollRecord.hours || 0} hr
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center gap-4">
            <div className="flex flex-col w-full">
              <p className="text-sm text-muted-foreground">GOSI / Allowance</p>
              <div className=" flex items-center space-x-4 rounded-xl border w-full">
                {editMode ? (
                  <Input
                    type="text"
                    className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                    defaultValue={payrollRecord.gosi || 0}
                  />
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">
                      ${payrollRecord.gosi}
                    </p>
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
                    defaultValue={payrollRecord.overtime || 0}
                  />
                ) : (
                  <div className="flex-1 space-y-1 px-4 py-4">
                    <p className="text-sm font-medium leading-none">
                      ${payrollRecord.overtime || 0}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col text-start justify-start items-start gap-3">
          <p className="text-muted-foreground text-md">Total Gross</p>
          <p className="font-medium leading-none text-xl text-green-600">
            $
            {payrollRecord.salary +
              (payrollRecord.remaining || 0) +
              (payrollRecord.otherDeductions || 0) +
              (payrollRecord.gosi || 0) +
              (payrollRecord.overtime || 0) +
              (payrollRecord.advances || 0)}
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
                  defaultValue={payrollRecord.advances || 0}
                />
              ) : (
                <div className="flex-1 space-y-1 px-4 py-4">
                  <p className="text-sm font-medium leading-none">
                    ${payrollRecord.advances || 0}
                  </p>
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
                  defaultValue={payrollRecord.remaining || 0}
                />
              ) : (
                <div className="flex-1 space-y-1 px-4 py-4">
                  <p className="text-sm font-medium leading-none">
                    ${payrollRecord.remaining || 0}
                  </p>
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
                  defaultValue={payrollRecord.otherDeductions || 0}
                />
              ) : (
                <div className="flex-1 space-y-1 px-4 py-4">
                  <p className="text-sm font-medium leading-none">
                    ${payrollRecord.otherDeductions || 0}
                  </p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col text-start justify-start items-start gap-3">
          <p className="text-muted-foreground text-md">Total Deduction</p>
          <p className="font-medium leading-none text-xl text-red-600">
            - $
            {(payrollRecord.advances || 0) +
              (payrollRecord.remaining || 0) +
              (payrollRecord.otherDeductions || 0)}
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
              Accumulated Cost (
              {employee.EmployeeInfo.country === "Philippines" ? "PHP" : "SAR"})
            </p>
            <div className="flex items-center space-x-4 rounded-xl border w-full">
              {editMode ? (
                <div className="flex items-center space-x-4 rounded-xl border w-full">
                  <Input
                    type="text"
                    className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                    defaultValue={convertCurrency(
                      payrollRecord.accumulatedCost || 0,
                      employee.EmployeeInfo.country,
                    )}
                  />
                </div>
              ) : (
                <div className="flex-1 space-y-1 px-4 py-4">
                  <p className="text-sm font-medium leading-none">
                    {convertCurrency(
                      payrollRecord.accumulatedCost || 0,
                      employee.EmployeeInfo.country,
                    ) ?? 0}{" "}
                    {employee.EmployeeInfo.country === "Philippines"
                      ? "PHP"
                      : "SAR"}
                  </p>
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
                  defaultValue={payrollRecord.committedEquity || 0}
                />
              ) : (
                <div className="flex-1 space-y-1 px-4 py-4">
                  <p className="text-sm font-medium leading-none">
                    {payrollRecord.committedEquity ?? 0}%
                  </p>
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
                  defaultValue={payrollRecord.vestedEquity || 0}
                />
              ) : (
                <div className="flex-1 space-y-1 px-4 py-4">
                  <p className="text-sm font-medium leading-none">
                    {payrollRecord.vestedEquity ?? 0}%
                  </p>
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
                <p className="text-sm font-medium leading-none">
                  {(payrollRecord.salary +
                    (payrollRecord.overtime || 0) +
                    (payrollRecord.gosi || 0) -
                    (payrollRecord.remaining || 0) -
                    (payrollRecord.advances || 0) -
                    (payrollRecord.otherDeductions || 0)) *
                    3.75}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full">
            <p className="text-sm text-muted-foreground">USD</p>
            <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  $
                  {payrollRecord.salary +
                    (payrollRecord.overtime || 0) +
                    (payrollRecord.gosi || 0) -
                    (payrollRecord.remaining || 0) -
                    (payrollRecord.advances || 0) -
                    (payrollRecord.otherDeductions || 0)}
                </p>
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
  );
};

export default PayrollDetails;
