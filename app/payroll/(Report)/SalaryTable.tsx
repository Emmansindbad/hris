"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Employee, EmployeeInfo, PayRoll } from "@prisma/client";
import { cn } from "@/lib/utils";
type PayRollRecords = PayRoll & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

const SalaryTable = ({
  records,
}: {
  records: PayRollRecords[] | undefined;
}) => {
  if (!records) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">No Data Found</p>
      </div>
    );
  }
  const handlePrint = () => {
    const dialog = document.getElementById("dialog");
    if (dialog) {
      window.print();
    }
  };

  return (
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
        {records.map((record) => {
          return (
            <TableRow key={record.id}>
              <TableCell className="">{record.employee.name}</TableCell>
              <TableCell className="">
                {record.employee.payRate} / {record.employee.payFrequency}
              </TableCell>
              <TableCell className="">{record.salary} SAR</TableCell>
              <TableCell className="">
                {(record.otherDeductions || 0) +
                  (record.remaining || 0) +
                  (record.advances || 0)}
              </TableCell>
              <TableCell className="">
                {record.salary -
                  ((record.otherDeductions || 0) +
                    (record.remaining || 0) +
                    (record.advances || 0))}{" "}
                SAR
              </TableCell>
              <TableCell className="">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Details</Button>
                  </DialogTrigger>
                  <DialogContent
                    id="dialog"
                    className="w-full h-[700px] z-[99999999] flex flex-col justify-center items-center border-none shadow-none"
                  >
                    <DialogHeader>
                      <DialogTitle>
                        <Image
                          src={"/sindbad-logo.png"}
                          alt="Logo"
                          width={300}
                          height={300}
                        />
                      </DialogTitle>
                    </DialogHeader>
                    <div className="flex flex-col gap-4 text-center items-center">
                      <h1 className="text-4xl font-bold uppercase">Payslip</h1>
                      <div className="flex flex-col justify-start items-start self-start w-full gap-2">
                        <p className="w-full text-start border-b-2">
                          Payroll Period:{" "}
                          <span>
                            26/{record.month - 1}/{record.year} - 25/
                            {record.month}/{record.year}
                          </span>
                        </p>
                        <p className="w-full text-start border-b-2">
                          Employee ID: <span>{record.employeeId}</span>
                        </p>
                        <p className="w-full text-start border-b-2">
                          Employee Name: <span>{record.employee.name}</span>
                        </p>
                        <p className="w-full text-start border-b-2">
                          Position: <span>{record.employee.jobTitle}</span>
                        </p>
                        <h2 className="w-full text-xl font-semibold border-b-2">
                          Total Hours: {record.hours}
                        </h2>
                      </div>

                      <div className="flex flex-col justify-start items-start self-start w-full gap-2">
                        <div className="flex justify-between items-center w-full gap-8">
                          <div className="flex flex-col justify-start items-start self-start w-full gap-4">
                            <p className="text-nowrap">
                              Classification:{" "}
                              <span>{record.employee.payFrequency}</span>
                            </p>
                            <p className="text-nowrap">
                              Bank Details:{" "}
                              <span>
                                {record.employee.EmployeeInfo.bankAccount}
                              </span>
                            </p>
                            <p className="text-nowrap">
                              Basic Pay:{" "}
                              <span>
                                {record.employee.payRate} SAR /{" "}
                                {record.employee.payFrequency}
                              </span>
                            </p>
                            <p>
                              Gross Salary:{" "}
                              <span>
                                {record.salary +
                                  (record.gosi || 0) +
                                  (record.overtime || 0)}{" "}
                                SAR
                              </span>
                            </p>
                          </div>
                          <div className="flex flex-col justify-start items-start self-start w-full gap-4">
                            <p className="font-semibold">Deductions</p>
                            <ul className="">
                              Cash Advance: <span>{record.advances || 0}</span>{" "}
                              SAR
                            </ul>
                            <p className="font-semibold text-nowrap">
                              Other Deductions:{" "}
                              <span>{record.otherDeductions || 0}</span> SAR
                            </p>
                            <h2 className="">
                              Total Deduction:{" "}
                              {(record.advances || 0) +
                                (record.otherDeductions || 0)}{" "}
                              SAR
                            </h2>
                          </div>
                        </div>
                        <h2 className="text-2xl font-semibold uppercase my-4 print:mb-0">
                          Net Salary:{" "}
                          {record.salary +
                            (record.gosi || 0) +
                            (record.overtime || 0) -
                            ((record.advances || 0) +
                              (record.otherDeductions || 0))}{" "}
                          SAR
                        </h2>
                      </div>
                    </div>
                    <DialogFooter className="flex w-full print:hidden">
                      <Button
                        variant="default"
                        className={cn(
                          "w-full bg-gradient-to-b from-green-600 to-blue-600",
                        )}
                        onClick={() => {
                          handlePrint();
                        }}
                      >
                        Download Payslip
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default SalaryTable;
