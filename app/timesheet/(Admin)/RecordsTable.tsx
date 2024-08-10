"use client";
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
  PROJECT_MAPPER,
  ACTIVITY_MAPPER,
} from "@/validators/option-validator";
import {
  Employee,
  EmployeeInfo,
  TimeRecord,
  EmployeeStatus,
} from "@prisma/client";
import { ChevronsUpDown, Check, Loader2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

type GroupByEmployee = {
  id: string;
  employee: Employee & { EmployeeInfo: EmployeeInfo };
  hours: number;
  date: Date;
};

const RecordsTable = ({
  records,
}: {
  records: GroupByEmployee[] | undefined;
}) => {
  if (!records) {
    return <div>No records found</div>;
  }
  return (
    <Table className="font-semibold w-full">
      <TableHeader>
        <TableRow className="font-semibold">
          <TableHead className="w-48">Date</TableHead>
          <TableHead className="w-36">Name</TableHead>
          <TableHead className="w-80 text-center mx-8">Working Hours</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="">
        {records.map((record) => {
          return (
            <TableRow key={record.id} className="hover:bg-gray-300/70">
              <TableCell className="">
                {record.date.toString().substring(0, 15)}
              </TableCell>
              <TableCell className="w-36">{record.employee.name}</TableCell>
              <TableCell className="text-center w-80">
                <div className="w-full bg-gray-200 rounded-full h-5 flex flex-col gap-2">
                  <div
                    className={cn(
                      "relative flex flex-row-reverse h-5 rounded-full items-center",
                      {
                        "bg-green-500 text-white":
                          record.hours >= 8 ||
                          (record.hours >= 4 &&
                            record.employee.status === EmployeeStatus.parttime),
                        "bg-yellow-400 text-black":
                          record.hours >= 4 &&
                          record.hours < 8 &&
                          record.employee.status === EmployeeStatus.fulltime,
                        "bg-red-500 text-white":
                          record.hours < 4 &&
                          record.employee.status === EmployeeStatus.fulltime,
                      },
                    )}
                    style={{
                      width: `${(record.hours / (record.employee.status === EmployeeStatus.parttime ? 4 : 8)) * 100 <= 100 ? (record.hours / (record.employee.status === EmployeeStatus.parttime ? 4 : 8)) * 100 : 100}%`,
                    }}
                  >
                    <p className="text-end mr-2">
                      {record.hours.toFixed(1)} hr
                    </p>
                  </div>
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default RecordsTable;
