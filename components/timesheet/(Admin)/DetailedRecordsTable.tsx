"use client";
import { toast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { modifyRecord } from "@/app/(default)/timesheet/actions";
import { useMutation } from "@tanstack/react-query";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ACTIVITY_MAPPER } from "@/validators/option-validator";

import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import {
  Activity,
  Employee,
  EmployeeInfo,
  Project,
  TimeRecord,
} from "@prisma/client";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { AppliedRecord } from "@/models/Record";
import { z } from "zod";
import ModifyForm from "./ModifyForm";
import { queryClient } from "@/components/Provider";
type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

const DetailedRecordsTable = ({
  projects,
  records,
}: {
  projects: Project[];
  records: EmployeeRecord[] | undefined;
}) => {
  const router = useRouter();

  const { mutate: updateRecord } = useMutation({
    mutationKey: ["update-record"],
    mutationFn: async (data: z.infer<typeof AppliedRecord>) =>
      modifyRecord({ record: data }),
    onSuccess: async () => {
      toast({
        title: `Record Updated Successfully`,
        description: `Record Updated Successfully with`,
        className: "bg-green-600 text-white",
        variant: "default",
      });
      router.push("/timesheet?tab=detailed-records");
      queryClient.invalidateQueries({
        queryKey: [
          "records-admin",
          "details-admin",
          "records-emp",
          "details-emp",
        ],
      });
    },
    onError: (_) => {
      toast({
        title: "Error",
        description: "Error while adding record, please try again",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof AppliedRecord>) => {
    updateRecord({ ...data });
  };

  const onInvalid = (_: any) => {
    toast({
      title: "Error",
      description: `Error while adding / updating record, please try again`,
      variant: "destructive",
    });
  };

  if (!records || records.length === 0) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">No Data Found</p>
        <p className="text-black/60 text-lg">Database not connected or no records available</p>
      </div>
    );
  }
  return (
    <Table className="font-semibold w-full">
      <TableHeader>
        <TableRow className="font-semibold">
          <TableHead className="w-72">Date</TableHead>
          <TableHead className="w-36">Name</TableHead>
          <TableHead className="w-48">Working Hours</TableHead>
          <TableHead className="w-80">Project</TableHead>
          <TableHead className="w-48">Activity</TableHead>
          <TableHead className="">Notes</TableHead>
          <TableHead className="">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="">
        {records!.map((record) => {
          const currentRecord: z.infer<typeof AppliedRecord> = {
            id: record.id,
            employeeId: record.employeeId,
            date: record.date,
            hours: Math.floor(record.hours || 0).toString(),
            project: record.projectId,
            minutes: Math.floor(
              (record.hours || 0) * 60 - Math.floor(record.hours || 0) * 60,
            ).toString(),
            activity: record.activity as Activity,
            details: record.details || "",
          };
          return (
            <TableRow key={record.id} className="hover:bg-gray-300/70 h-12">
              <TableCell className="w-48">
                {record.date ? record.date.toString().substring(0, 15) : ""}
              </TableCell>
              <TableCell className="w-36">{record.employee?.name || ""}</TableCell>
              <TableCell className="w-36">
                {(record.hours || 0).toFixed(1)} hr
              </TableCell>
              <TableCell className="w-64">
                {projects?.find((p) => p.id === record.projectId)?.name || ""}
              </TableCell>
              <TableCell className="w-48">
                {ACTIVITY_MAPPER[record.activity]}
              </TableCell>
              <TableCell>
                <Popover>
                  <PopoverTrigger
                    className={buttonVariants({
                      variant: "outline",
                      className: "flex justify-center items-center my-2",
                    })}
                  >
                    Details
                  </PopoverTrigger>
                  <PopoverContent className="text-start">
                    {record.details || "No details"}
                  </PopoverContent>
                </Popover>
              </TableCell>
              <TableCell>
                <Dialog key={record.id}>
                  <DialogTrigger asChild>
                    <Button variant="default">Modify</Button>
                  </DialogTrigger>
                  <ModifyForm
                    key={record.id}
                    projects={projects}
                    currRecord={currentRecord}
                    onSubmit={onSubmit}
                    onInvalid={onInvalid}
                  />
                </Dialog>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default DetailedRecordsTable;
