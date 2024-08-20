import {
  Employee,
  EmployeeInfo,
  EmployeeStatus,
  Project,
  TimeRecord,
} from "@prisma/client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ACTIVITY_MAPPER, PROJECT_MAPPER } from "@/validators/option-validator";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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
  projects,
}: {
  records: EmployeeRecord[] | undefined;
  projects: Project[];
}) => {
  if (!records) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">No Data Found</p>
      </div>
    );
  }
  return (
    <Table className="font-semibold">
      <TableHeader>
        <TableRow className="font-semibold">
          <TableHead className="w-64">Date</TableHead>
          <TableHead className="w-64">Working Hours</TableHead>
          <TableHead className="w-64">Project</TableHead>
          <TableHead className="w-48">Activity</TableHead>
          <TableHead className="">Details</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="">
        {records.map((record) => {
          return (
            <TableRow key={record.id} className="hover:bg-gray-300/70 h-12">
              <TableCell className="w-36">
                {record.date.toString().substring(0, 15)}
              </TableCell>
              <TableCell className="w-64">
                {record.hours.toFixed(1)} hr
              </TableCell>
              <TableCell className="w-64">
                {projects.find((p) => p.id === record.projectId)?.name}
              </TableCell>
              <TableCell className="w-48">
                {ACTIVITY_MAPPER[record.activity]}
              </TableCell>
              <TableCell>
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
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default DetailedRecordsTable;
