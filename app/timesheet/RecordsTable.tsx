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
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { ChevronsUpDown, Check, Loader2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

const RecordsTable = ({ records }: { records: EmployeeRecord[] }) => {
  if (!records) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Records</p>
      </div>
    );
  }
  return (
    <Table className="font-semibold w-full">
      <TableHeader>
        <TableRow className="font-semibold">
          <TableHead className="w-36">Name</TableHead>
          <TableHead className="w-64">Working Hours</TableHead>
          <TableHead className="w-64">Project</TableHead>
          <TableHead className="w-48">Activity</TableHead>
          <TableHead className="">Details</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="">
        {records.map((record) => {
          return (
            <TableRow key={record.id}>
              <TableCell className="w-36">{record.employee.name}</TableCell>
              <TableCell className="text-center w-64">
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
              <TableCell className="w-64">
                {PROJECT_MAPPER[record.project]}
              </TableCell>
              <TableCell className="w-48">
                {ACTIVITY_MAPPER[record.activity]}
              </TableCell>
              <TableCell>
                <HoverCard>
                  <HoverCardTrigger>
                    <Button>Details</Button>
                  </HoverCardTrigger>
                  <HoverCardContent className="text-start">
                    {record.details}
                  </HoverCardContent>
                </HoverCard>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default RecordsTable;
