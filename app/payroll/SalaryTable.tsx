import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Employee, EmployeeInfo, PayRoll } from "@prisma/client";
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
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">Details</Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80">
                    <div className="flex flex-col gap-4 text-center items-center">
                      <Image
                        src={"/sindbad-logo.png"}
                        alt="Logo"
                        width={400}
                        height={400}
                      />
                      <h1 className="text-4xl font-bold uppercase">Payslip</h1>
                      <div className="flex flex-col justify-start items-start self-start w-full gap-2">
                        <p>
                          Payroll Period:{" "}
                          <span>
                            {record.month} - {record.year}
                          </span>
                        </p>
                        <p>
                          Employee ID: <span>{record.employeeId}</span>
                        </p>
                        <p>
                          Employee Name: <span>{record.employee.name}</span>
                        </p>
                        <p>
                          Position: <span>{record.employee.jobTitle}</span>
                        </p>

                        <h2 className="text-2xl font-semibold">
                          Total Hours: {record.hours}
                        </h2>
                      </div>

                      <div className="flex flex-col justify-start items-start self-start w-full gap-2">
                        <div className="flex justify-between items-center w-full gap-40">
                          <div className="flex flex-col justify-start items-start self-start w-full gap-4">
                            <p>
                              Classification:{" "}
                              <span>{record.employee.payFrequency}</span>
                            </p>
                            <p>
                              Bank Details:{" "}
                              <span>
                                {record.employee.EmployeeInfo.bankAccount}
                              </span>
                            </p>
                            <p>
                              Basic Pay:{" "}
                              <span>
                                {record.employee.payRate} /{" "}
                                {record.employee.payFrequency}
                              </span>
                            </p>
                            <p>
                              Gross Salary:{" "}
                              <span>
                                {record.salary +
                                  (record.gosi || 0) +
                                  (record.overtime || 0)}
                              </span>
                            </p>
                          </div>
                          <div className="flex flex-col justify-start items-start self-start w-full gap-4">
                            <p className="font-semibold">Deductions</p>
                            <ul className="ml-8 w-full">
                              Cash Advance: <span>{record.advances || 0}</span>
                            </ul>
                            <p className="font-semibold">
                              Other Deductions:{" "}
                              <span>{record.otherDeductions || 0}</span>
                              SAR
                            </p>
                            <h2 className="">
                              Total Deduction:{" "}
                              {(record.advances || 0) +
                                (record.otherDeductions || 0)}{" "}
                              SAR
                            </h2>
                          </div>
                        </div>
                        <h2 className="text-2xl font-semibold uppercase my-8">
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
                  </PopoverContent>
                </Popover>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default SalaryTable;
