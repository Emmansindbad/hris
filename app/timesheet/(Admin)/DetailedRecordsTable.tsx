"use client";
import { toast, useToast } from "@/components/ui/use-toast";
import {} from "@/validators/option-validator";
import { useRouter } from "next/navigation";
import { modifyRecord } from "../actions";
import { useMutation } from "@tanstack/react-query";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PROJECT_MAPPER, ACTIVITY_MAPPER } from "@/validators/option-validator";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Activity,
  Employee,
  EmployeeInfo,
  ProjectsAbbr,
  TimeRecord,
} from "@prisma/client";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { AppliedRecord } from "../record";
import { z } from "zod";
import ModifyForm from "./ModifyForm";
import { useState } from "react";
import { queryClient } from "@/components/Provider";
type EmployeeRecord = TimeRecord & {
  employee: Employee & { EmployeeInfo: EmployeeInfo };
};

const DetailedRecordsTable = ({
  records,
}: {
  records: EmployeeRecord[] | undefined;
}) => {
  const router = useRouter();
  const [showPopover, setShowPopover] = useState(false);

  const { mutate: updateRecord } = useMutation({
    mutationKey: ["update-record"],
    mutationFn: async (data: z.infer<typeof AppliedRecord>) =>
      modifyRecord({ record: data }),
    onSuccess: async ({ id }) => {
      console.log("Record Updated Successfully");
      toast({
        title: `Record Updated Successfully`,
        description: `Record Updated Successfully with id ${id}`,
        className: "bg-green-600 text-white",
        variant: "default",
      });
      router.push("/timesheet?page=detailed");
      queryClient.invalidateQueries({
        queryKey: ["records"],
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Error while adding record, please try again",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof AppliedRecord>) => {
    updateRecord({ ...data });
    setShowPopover(false);
  };

  const onInvalid = (errors: any) => {
    console.log(errors);
    toast({
      title: "Error",
      description: `Error while adding / updating record, please try again ${errors.message}`,
      variant: "destructive",
    });
  };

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
          <TableHead className="w-48">Date</TableHead>
          <TableHead className="w-36">Name</TableHead>
          <TableHead className="w-36">Working Hours</TableHead>
          <TableHead className="w-64">Project</TableHead>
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
            hours: Math.floor(record.hours).toString(),
            project: record.project as ProjectsAbbr,
            minutes: Math.floor(
              record.hours * 60 - Math.floor(record.hours) * 60,
            ).toString(),
            activity: record.activity as Activity,
            details: record.details,
          };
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
                    {record.details}
                  </PopoverContent>
                </Popover>
              </TableCell>
              <TableCell>
                <Dialog key={record.id} onOpenChange={setShowPopover}>
                  <DialogTrigger asChild>
                    <Button variant="default">Modify</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader className="hidden">
                      <DialogTitle>Edit profile</DialogTitle>
                      <DialogDescription>
                        Make changes to your profile here. Click save when
                        you're done.
                      </DialogDescription>
                    </DialogHeader>
                    <ModifyForm
                      key={record.id}
                      currRecord={currentRecord}
                      onSubmit={onSubmit}
                      onInvalid={onInvalid}
                    />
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

export default DetailedRecordsTable;
