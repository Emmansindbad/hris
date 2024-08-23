"use client";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn, convertCurrency, lastFirst } from "@/lib/utils";
import { MONTHS, MONTHS_NUM_MAPPER } from "@/validators/option-validator";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { Employee, EmployeeInfo } from "@prisma/client";
import { ScrollArea } from "@/components/ui/scroll-area";
import PayrollDetails from "./PayrollDetails";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createPayroll, getEmployees } from "./actions";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { PayrollSchema } from "./PayrollRecords";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";

export type EmployeeWithInfo = Employee & {
  EmployeeInfo: EmployeeInfo;
};

const NewPayroll = () => {
  const [employee, setEmployee] = useState<EmployeeWithInfo | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const form = useForm<z.infer<typeof PayrollSchema>>({
    resolver: zodResolver(PayrollSchema),
    defaultValues: {
      year: new Date().getFullYear(),
      month: new Date().getMonth() + 1,
    },
  });

  useEffect(() => {
    const initialParams = new URLSearchParams(searchParams.toString());
    if (!initialParams.has("tab") || initialParams.get("tab") !== "new") {
      initialParams.set("tab", "new");
      initialParams.delete("emp");
      initialParams.delete("month");
      initialParams.delete("year");
      router.push(`${pathname}?${initialParams.toString()}`);
    }
  }, []);

  const {
    data: employees,
    isLoading: employeesLoading,
    isError: employeeError,
  } = useQuery({
    queryKey: ["employees"],
    queryFn: async () => {
      return getEmployees() as Promise<EmployeeWithInfo[]>;
    },
  });

  const { mutate: newPayroll } = useMutation({
    mutationKey: ["createPayroll"],
    mutationFn: async (data: z.infer<typeof PayrollSchema>) => {
      return createPayroll(data);
    },
    onSuccess: () => {
      router.push(`${pathname}?tab=payslip`);
    },
  });

  useEffect(() => {
    console.log(form.getValues());
  }, [form.getValues()]);

  const onSubmit = (data: z.infer<typeof PayrollSchema>) => {
    newPayroll(data);
  };

  const onInvalid = () => {
    toast({
      title: "Error",
      description: "Please fill in all required fields",
      duration: 5000,
    });
  };

  if (employeesLoading) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Payroll Data</p>
      </div>
    );
  }
  if (employeeError) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">Error Loading Employees</p>
      </div>
    );
  }

  return (
    <div className="">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col justify-center items-center"
        >
          <div className="space-y-8 flex flex-col bg-brown rounded-md items-center p-4">
            <h2 className="font-semibold text-2xl py-2 text-center">
              New Payroll
            </h2>
            <div className="flex flex-col md:flex-row lg:flex-row gap-5 w-full justify-center items-center">
              <FormField
                control={form.control}
                name="employeeId"
                render={({ field }) => (
                  <FormItem className="flex flex-row gap-2 items-center justify-center w-64">
                    <FormControl>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            role="combobox"
                            className="w-full justify-between"
                          >
                            {employee ? employee.name : "Select Employee"}
                            <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <ScrollArea className="w-[200px] h-[150px]">
                            {employees?.map((emp) => {
                              return (
                                <DropdownMenuItem
                                  key={emp.id}
                                  className={cn(
                                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                                    {
                                      "bg-zinc-100":
                                        form.getValues().employeeId === emp.id,
                                    },
                                  )}
                                  onClick={() => {
                                    field.onChange(emp.id);
                                    setEmployee(emp);
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      form.getValues().employeeId === emp.id
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {emp.name}
                                </DropdownMenuItem>
                              );
                            })}
                          </ScrollArea>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="month"
                render={({ field }) => (
                  <FormItem className="flex flex-row gap-2 items-center justify-center w-64">
                    <FormControl>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            role="combobox"
                            className="w-full justify-between"
                          >
                            {form.getValues().month
                              ? MONTHS.options[form.getValues().month - 1].label
                              : MONTHS.options[new Date().getMonth()].label}
                            <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <ScrollArea className="w-[200px] h-[150px]">
                            {MONTHS.options.map((month) => {
                              return (
                                <DropdownMenuItem
                                  key={month.value}
                                  className={cn(
                                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                                    {
                                      "bg-zinc-100":
                                        form.getValues().month ===
                                        MONTHS_NUM_MAPPER[month.value],
                                    },
                                  )}
                                  onClick={() => {
                                    field.onChange(
                                      MONTHS_NUM_MAPPER[month.value],
                                    );
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      form.getValues().month ===
                                        MONTHS_NUM_MAPPER[month.value]
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {month.label}
                                </DropdownMenuItem>
                              );
                            })}
                          </ScrollArea>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="year"
                render={({ field }) => (
                  <FormItem className="flex flex-row gap-2 items-center justify-center w-64">
                    <FormControl>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            role="combobox"
                            className="w-full justify-between"
                          >
                            {form.getValues().year || new Date().getFullYear()}
                            <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <ScrollArea className="w-[200px] h-[150px]">
                            {[
                              new Date().getFullYear() - 1,
                              new Date().getFullYear(),
                            ].map((year) => {
                              return (
                                <DropdownMenuItem
                                  key={year}
                                  className={cn(
                                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                                    {
                                      "bg-zinc-100":
                                        form.getValues().year === year,
                                    },
                                  )}
                                  onClick={() => {
                                    field.onChange(year);
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      form.getValues().year === year
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {year}
                                </DropdownMenuItem>
                              );
                            })}
                          </ScrollArea>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
                          {form.getValues().employeeId}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col w-full">
                    <p className="text-sm text-muted-foreground">Name</p>
                    <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">
                          {employee ? lastFirst(employee.name) : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col w-full">
                    <p className="text-sm text-muted-foreground">
                      Bank Account
                    </p>
                    <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">
                          {employee ? employee.EmployeeInfo.bankAccount : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col w-full">
                    <p className="text-sm text-muted-foreground">Salary Rate</p>
                    <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">
                          {employee
                            ? `${employee.payRate} /
                          ${employee.payFrequency}`
                            : ""}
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
                <CardContent className="flex flex-col gap-4">
                  <div className="flex justify-center gap-8">
                    <div className="flex flex-col w-fit">
                      <FormField
                        control={form.control}
                        name="salary"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormLabel className="text-sm text-muted-foreground">
                              Income
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="salary"
                                className="border bg-transparent text-sm font-medium px-4 py-2"
                                onChange={field.onChange}
                                defaultValue={employee ? employee.payRate : 0}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="flex flex-col w-fit">
                      <FormField
                        control={form.control}
                        name="salary"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormLabel className="text-sm text-muted-foreground">
                              Rate
                            </FormLabel>
                            <FormControl>
                              <Input
                                readOnly
                                type="number"
                                className="border bg-transparent text-sm font-medium px-4 py-2"
                                defaultValue={employee ? employee.payRate : 0}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <div className="flex justify-center gap-8">
                    <div className="flex flex-col w-fit">
                      <FormField
                        control={form.control}
                        name="days"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormLabel className="text-sm text-muted-foreground">
                              No. Of Days
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Days"
                                onChange={field.onChange}
                                className="border bg-transparent text-sm font-medium px-4 py-2"
                                defaultValue={30}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="flex flex-col w-fit">
                      <FormField
                        control={form.control}
                        name="hours"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormLabel className="text-sm text-muted-foreground">
                              Hours
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                className="border bg-transparent text-sm font-medium px-4 py-2"
                                defaultValue={240}
                                onChange={field.onChange}
                                placeholder="Hours"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <div className="flex justify-center gap-8">
                    <div className="flex flex-col w-fit">
                      <FormField
                        control={form.control}
                        name="gosi"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormLabel className="text-sm text-muted-foreground">
                              GOSI / Allowance
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                className="w-full border bg-transparent text-sm font-medium px-4 py-2"
                                defaultValue={0}
                                onChange={field.onChange}
                                placeholder="GOSI"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="flex flex-col w-fit">
                      <FormField
                        control={form.control}
                        name="overtime"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start justify-center">
                            <FormLabel className="text-sm text-muted-foreground">
                              Overtime
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                className="w-full border bg-transparent text-sm font-medium px-4 py-2"
                                placeholder="Overtime"
                                onChange={field.onChange}
                                defaultValue={
                                  form.getValues().hours > 240
                                    ? form.getValues().hours - 240 * 3.75 * 1.5
                                    : 0
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col text-start justify-start items-start gap-3">
                  <p className="text-muted-foreground text-md">Total Gross</p>
                  <p className="font-medium leading-none text-xl text-green-600">
                    $
                    {form.getValues().salary
                      ? form.getValues().salary +
                        form.getValues().remaining +
                        form.getValues().otherDeductions +
                        form.getValues().gosi +
                        form.getValues().overtime +
                        form.getValues().advances
                      : 0}
                  </p>
                </CardFooter>
              </Card>

              <Card className={cn("w-[350px]")}>
                <CardHeader>
                  <CardTitle>Deductions</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="flex flex-col w-full">
                    <FormField
                      control={form.control}
                      name="advances"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start justify-center w-64">
                          <FormLabel className="text-sm text-muted-foreground">
                            Cash Advance
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              className="w-full border px-4 py-2 bg-transparent text-sm font-medium"
                              placeholder="advances"
                              onChange={field.onChange}
                              defaultValue={0}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex flex-col w-full">
                    <FormField
                      control={form.control}
                      name="remaining"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start justify-center w-64">
                          <FormLabel className="text-sm text-muted-foreground">
                            Remaining Cash Advance
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              className="w-full border bg-transparent text-sm font-medium px-4 py-2"
                              placeholder="Remaining"
                              onChange={field.onChange}
                              defaultValue={0}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex flex-col w-full">
                    <FormField
                      control={form.control}
                      name="otherDeductions"
                      render={({ field }) => (
                        <FormItem className="flex flex-col items-start justify-center w-64">
                          <FormLabel className="text-sm text-muted-foreground">
                            Other Deductions
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              className="w-full border bg-transparent text-sm font-medium px-4 py-2"
                              placeholder="Remaining"
                              onChange={field.onChange}
                              defaultValue={0}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col text-start justify-start items-start gap-3">
                  <p className="text-muted-foreground text-md">
                    Total Deduction
                  </p>
                  <p className="font-medium leading-none text-xl text-red-600">
                    - $
                    {(form.getValues().advances || 0) +
                      (form.getValues().remaining || 0) +
                      (form.getValues().otherDeductions || 0)}
                  </p>
                </CardFooter>
              </Card>
              <Card className={cn("w-[350px]")}>
                <CardHeader>
                  <CardTitle>ESOP</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="flex flex-col w-full">
                    <FormField
                      control={form.control}
                      name="accumulatedCost"
                      render={({ field }) => (
                        <FormItem className="w-full flex flex-col items-start justify-center">
                          <FormLabel className="text-sm text-muted-foreground">
                            Accumulated Cost{" "}
                            {employee
                              ? employee.EmployeeInfo.country === "Philippines"
                                ? "(PHP)"
                                : "(SAR)"
                              : ""}
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              className="w-full bg-transparent text-sm font-medium px-4"
                              defaultValue={
                                employee
                                  ? convertCurrency(
                                      form.getValues().accumulatedCost || 0,
                                      employee.EmployeeInfo.country ||
                                        "Saudi Arabia",
                                    )
                                  : ""
                              }
                              placeholder="Accumulated Cost"
                              onChange={field.onChange}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex flex-col w-full">
                    <FormField
                      control={form.control}
                      name="committedEquity"
                      render={({ field }) => (
                        <FormItem className="w-full flex flex-col items-start justify-center">
                          <FormLabel className="text-sm text-muted-foreground">
                            Committed Equity
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              className="w-full border bg-transparent text-sm font-medium px-4 py-2"
                              defaultValue={0}
                              placeholder="Committed Equity"
                              onChange={field.onChange}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex flex-col w-full">
                    <FormField
                      control={form.control}
                      name="vestedEquity"
                      render={({ field }) => (
                        <FormItem className="w-full flex flex-col items-start justify-center">
                          <FormLabel className="text-sm text-muted-foreground">
                            Vested Equity
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              className="w-full border bg-transparent text-sm font-medium px-4 py-2"
                              defaultValue={0}
                              placeholder="Vested Equity"
                              onChange={field.onChange}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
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
                          {form.getValues().employeeId &&
                            form.getValues().salary &&
                            (form.getValues().salary +
                              (form.getValues().overtime || 0) +
                              (form.getValues().gosi || 0) -
                              (form.getValues().remaining || 0) -
                              (form.getValues().advances || 0) -
                              (form.getValues().otherDeductions || 0)) *
                              3.75 +
                              " SAR"}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col w-full">
                    <p className="text-sm text-muted-foreground">USD</p>
                    <div className="flex items-center space-x-4 rounded-xl border px-4 py-4 w-full">
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">
                          {form.getValues().employeeId &&
                            form.getValues().salary &&
                            "$" +
                              (form.getValues().salary +
                                (form.getValues().overtime || 0) +
                                (form.getValues().gosi || 0) -
                                (form.getValues().remaining || 0) -
                                (form.getValues().advances || 0) -
                                (form.getValues().otherDeductions || 0))}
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
                </CardFooter>
              </Card>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
};
// <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 justify-center items-start my-6">
//   <div className="relative flex flex-col gap-3">
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <Button
//           variant="outline"
//           role="combobox"
//           className="w-full justify-between"
//         >
//           {employees?.find((emp) => emp.id === searchParams.get("emp"))!
//             .name || "Select Employee"}
//           <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
//         </Button>
//       </DropdownMenuTrigger>
//       <DropdownMenuContent>
//         <ScrollArea className="w-[200px] h-[150px]">
//           {employees?.map((employee) => {
//             return (
//               <DropdownMenuItem
//                 key={employee.id}
//                 className={cn(
//                   "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
//                   {
//                     "bg-zinc-100":
//                       employee.id === searchParams.get("emp"),
//                   },
//                 )}
//                 onClick={() => {
//                   updateSearchParams("emp", employee.id);
//                 }}
//               >
//                 <Check
//                   className={cn(
//                     "mr-2 h-4 w-4",
//                     employee.id === searchParams.get("emp")
//                       ? "opacity-100"
//                       : "opacity-0",
//                   )}
//                 />
//                 {employee.name}
//               </DropdownMenuItem>
//             );
//           })}
//         </ScrollArea>
//       </DropdownMenuContent>
//     </DropdownMenu>
//   </div>
//   <div className="relative flex flex-col gap-3">
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <Button
//           variant="outline"
//           role="combobox"
//           className="w-full justify-between"
//         >
//           {MONTHS.options[new Date().getMonth()].label}
//           <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
//         </Button>
//       </DropdownMenuTrigger>
//       <DropdownMenuContent>
//         {MONTHS.options.map((month) => {
//           return (
//             <DropdownMenuItem
//               key={month.value}
//               className={cn(
//                 "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
//                 {
//                   "bg-zinc-100":
//                     searchParams.get("month") ===
//                     MONTHS_NUM_MAPPER[month.value].toString(),
//                 },
//               )}
//               onClick={() => {}}
//             >
//               <Check
//                 className={cn(
//                   "mr-2 h-4 w-4",
//                   searchParams.get("month") ===
//                     MONTHS_NUM_MAPPER[month.value].toString()
//                     ? "opacity-100"
//                     : "opacity-0",
//                 )}
//               />
//               {month.label}
//             </DropdownMenuItem>
//           );
//         })}
//       </DropdownMenuContent>
//     </DropdownMenu>
//   </div>
//   <div className="relative flex flex-col gap-3">
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <Button
//           variant="outline"
//           role="combobox"
//           className="w-full justify-between"
//         >
//           {new Date().getFullYear()}
//           <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
//         </Button>
//       </DropdownMenuTrigger>
//       <DropdownMenuContent>
//         {[new Date().getFullYear() - 1, new Date().getFullYear()].map(
//           (year) => {
//             return (
//               <DropdownMenuItem
//                 key={year}
//                 className={cn(
//                   "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
//                   {
//                     "bg-zinc-100":
//                       searchParams.get("year") === year.toString(),
//                   },
//                 )}
//                 onClick={() => {}}
//               >
//                 <Check
//                   className={cn(
//                     "mr-2 h-4 w-4",
//                     searchParams.get("year") === year.toString()
//                       ? "opacity-100"
//                       : "opacity-0",
//                   )}
//                 />
//                 {year}
//               </DropdownMenuItem>
//             );
//           },
//         )}
//       </DropdownMenuContent>
//     </DropdownMenu>
//   </div>
// </div>

export default NewPayroll;
