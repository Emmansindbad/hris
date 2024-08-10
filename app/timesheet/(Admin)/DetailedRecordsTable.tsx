"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PROJECT_MAPPER, ACTIVITY_MAPPER } from "@/validators/option-validator";
import { Employee, EmployeeInfo, TimeRecord } from "@prisma/client";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

const DetailedRecordsTable = ({
  records,
}: {
  records: EmployeeRecord[] | undefined;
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
          <TableHead className="w-36">Working Hours</TableHead>
          <TableHead className="w-64">Project</TableHead>
          <TableHead className="w-48">Activity</TableHead>
          <TableHead className="">Notes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="">
        {records!.map((record) => {
          return (
            <TableRow key={record.id} className="hover:bg-gray-300/70 h-12">
              <TableCell className="w-48">
                {record.date.toString().substring(0, 15)}
              </TableCell>
              <TableCell className="w-36">{record.employee.name}</TableCell>
              <TableCell className="w-36">
                {record.hours.toFixed(1)} hr
              </TableCell>
              <TableCell className="w-64">
                {PROJECT_MAPPER[record.project]}
              </TableCell>
              <TableCell className="w-48">
                {ACTIVITY_MAPPER[record.activity]}
              </TableCell>
              <Popover>
                <PopoverTrigger
                  className={buttonVariants({
                    variant: "default",
                    className: "flex justify-center items-center my-2",
                  })}
                >
                  Details
                </PopoverTrigger>
                <PopoverContent className="text-start">
                  {record.details}
                </PopoverContent>
              </Popover>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default DetailedRecordsTable;
