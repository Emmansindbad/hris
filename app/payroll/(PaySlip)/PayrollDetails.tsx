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
import { Input } from "@/components/ui/input";
import { cn, convertCurrency, lastFirst } from "@/lib/utils";
import { PayRoll } from "@prisma/client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ModifyPayrollSchema } from "../PayrollRecords";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/components/ui/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query";
import { updatePayroll } from "../actions";
import { queryClient } from "@/components/Provider";
import { EmployeeWithInfo } from "../models";
import { Loader2 } from "lucide-react";
import { MONTHS, MONTHS_MAPPER } from "@/validators/option-validator";

const PayrollDetails = ({
  employee,
  payrollRecord,
}: {
  employee: EmployeeWithInfo;
  payrollRecord: PayRoll;
}) => {
  if (!employee) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Data...</p>
      </div>
    );
  }
  if (!payrollRecord && employee) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center my-24">
        <p className="text-black/80 text-2xl">
          No Record Exists For {employee.name} in this month
        </p>
      </div>
    );
  }
  const [editMode, setEditMode] = useState(false);

  const form = useForm<z.infer<typeof ModifyPayrollSchema>>({
    resolver: zodResolver(ModifyPayrollSchema),
    defaultValues: {
      payrollId: payrollRecord!.id,
      salary: payrollRecord!.salary || 0,
      hours: payrollRecord!.hours || 0,
      days: payrollRecord!.days || 0,
      advances: payrollRecord!.advances || 0,
      remaining: payrollRecord!.remaining || 0,
      otherDeductions: payrollRecord!.otherDeductions || 0,
      overtime: payrollRecord!.overtime || 0,
      gosi: payrollRecord!.gosi || 0,
      accumulatedCost: payrollRecord!.accumulatedCost || 0,
      committedEquity: payrollRecord!.committedEquity || 0,
      vestedEquity: payrollRecord!.vestedEquity || 0,
    },
  });

  const { mutate: modifyPayroll } = useMutation({
    mutationKey: ["modify-payroll"],
    mutationFn: async (data: z.infer<typeof ModifyPayrollSchema>) =>
      await updatePayroll(data),
    onSuccess: ({ month, year }) => {
      toast({
        title: "Success",
        description: `Payslip for ${employee!.name} for ${MONTHS.options[month - 1].label}/${year} has been updated`,
        className: "bg-green-600 text-white",
        duration: 5000,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Error While Updating Payroll Record, Please Try Again`,
        variant: "destructive",
      });
      console.log(error);
    },
  });

  function onSubmit(data: z.infer<typeof ModifyPayrollSchema>) {
    modifyPayroll(data);
  }

  const onInvalid = (errors: any) => {
    console.log(errors);
    toast({
      title: "Error",
      description: `Error while adding / updating record, please try again ${errors.message}`,
      variant: "destructive",
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit, onInvalid)}>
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
                      {employee.id || "N/A"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col w-full">
                <p className="text-sm text-muted-foreground">Name</p>
                <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {lastFirst(employee.name || "")}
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
                      <FormField
                        control={form.control}
                        name="salary"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormControl>
                              <Input
                                type="text"
                                className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                                onChange={field.onChange}
                                defaultValue={
                                  payrollRecord.salary +
                                  (payrollRecord.remaining || 0) +
                                  (payrollRecord.otherDeductions ||
                                    0 + (payrollRecord.advances || 0))
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    ) : (
                      <div className="flex-1 space-y-1 px-4 py-4">
                        <p className="text-sm font-medium leading-none">
                          $
                          {payrollRecord!.salary +
                            (payrollRecord!.remaining || 0) +
                            (payrollRecord!.otherDeductions || 0) +
                            (payrollRecord!.advances || 0)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col w-full">
                  <p className="text-sm text-muted-foreground">Rate</p>
                  <div className=" flex items-center space-x-4 rounded-xl border w-full">
                    {editMode ? (
                      <FormField
                        control={form.control}
                        name="salary"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="salary"
                                className="border-none bg-transparent text-sm font-medium px-4 py-2"
                                onChange={field.onChange}
                                defaultValue={employee ? employee.payRate : 0}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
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
                      <FormField
                        control={form.control}
                        name="days"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Days"
                                onChange={field.onChange}
                                className="border-none bg-transparent text-sm font-medium px-4 py-2"
                                defaultValue={payrollRecord!.days || 0}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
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
                      <FormField
                        control={form.control}
                        name="hours"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormControl>
                              <Input
                                type="number"
                                className="border-none bg-transparent text-sm font-medium px-4 py-2"
                                defaultValue={payrollRecord.hours || 0}
                                onChange={field.onChange}
                                placeholder="Hours"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    ) : (
                      <div className="flex-1 space-y-1 px-4 py-4">
                        <p className="text-sm font-medium leading-none">
                          {payrollRecord!.hours || 0} hr
                        </p>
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
                      <FormField
                        control={form.control}
                        name="gosi"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormControl>
                              <Input
                                type="number"
                                className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                                defaultValue={payrollRecord.gosi || 0}
                                onChange={field.onChange}
                                placeholder="GOSI"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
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
                      <FormField
                        control={form.control}
                        name="overtime"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormControl>
                              <Input
                                type="number"
                                className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                                placeholder="Overtime"
                                onChange={field.onChange}
                                defaultValue={payrollRecord.overtime || 0}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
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
                    <FormField
                      control={form.control}
                      name="advances"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start justify-center w-64">
                          <FormControl>
                            <Input
                              type="number"
                              className="w-full border-none px-4 py-2 bg-transparent text-sm font-medium"
                              placeholder="advances"
                              onChange={field.onChange}
                              defaultValue={payrollRecord.advances || 0}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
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
                    <FormField
                      control={form.control}
                      name="remaining"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start justify-center w-64">
                          <FormControl>
                            <Input
                              type="number"
                              className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                              placeholder="Remaining"
                              onChange={field.onChange}
                              defaultValue={payrollRecord.remaining || 0}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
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
                <p className="text-sm text-muted-foreground">
                  Other Deductions
                </p>
                <div className="flex items-center space-x-4 rounded-xl border w-full">
                  {editMode ? (
                    <FormField
                      control={form.control}
                      name="otherDeductions"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start justify-center w-64">
                          <FormControl>
                            <Input
                              type="text"
                              className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                              placeholder="Remaining"
                              onChange={field.onChange}
                              defaultValue={payrollRecord.otherDeductions || 0}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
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
                  {employee.EmployeeInfo.country === "Philippines"
                    ? "PHP"
                    : "SAR"}
                  )
                </p>
                <div className="flex items-center space-x-4 rounded-xl border w-full">
                  {editMode ? (
                    <FormField
                      control={form.control}
                      name="accumulatedCost"
                      render={({ field }) => (
                        <FormItem className="w-full flex flex-col items-start justify-center">
                          <FormControl>
                            <Input
                              type="number"
                              className="w-full border-none bg-transparent text-sm font-medium px-4"
                              defaultValue={payrollRecord.accumulatedCost || 0}
                              placeholder="Accumulated Cost"
                              onChange={field.onChange}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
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
                <p className="text-sm text-muted-foreground">
                  Committed Equity
                </p>
                <div className="flex items-center space-x-4 rounded-xl border w-full">
                  {editMode ? (
                    <FormField
                      control={form.control}
                      name="committedEquity"
                      render={({ field }) => (
                        <FormItem className="w-full flex flex-col items-start justify-center">
                          <FormControl>
                            <Input
                              type="number"
                              className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                              defaultValue={payrollRecord.committedEquity || 0}
                              placeholder="Committed Equity"
                              onChange={field.onChange}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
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
                    <FormField
                      control={form.control}
                      name="vestedEquity"
                      render={({ field }) => (
                        <FormItem className="w-full flex flex-col items-start justify-center">
                          <FormControl>
                            <Input
                              type="number"
                              className="w-full border-none bg-transparent text-sm font-medium px-4 py-2"
                              defaultValue={payrollRecord.vestedEquity || 0}
                              placeholder="Vested Equity"
                              onChange={field.onChange}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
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
                type="submit"
              >
                Save
              </Button>
              {editMode ? (
                <Button
                  className={buttonVariants({
                    className: "w-full bg-yellow-600",
                    variant: "destructive",
                  })}
                  type="button"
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
            </CardFooter>
          </Card>
        </div>
      </form>
    </Form>
  );
};

export default PayrollDetails;
