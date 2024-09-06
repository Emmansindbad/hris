"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ProjectStatus } from "@prisma/client";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, ChevronsUpDown } from "lucide-react";
import {
  ACTIVITY_MAPPER,
  ACTIVITY,
  HOURS,
  MINUTES,
} from "@/validators/option-validator";

import { Button, buttonVariants } from "@/components/ui/button";
import { AppliedRecord } from "@/models/Record";
import { z } from "zod";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useForm } from "react-hook-form";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Project } from "@prisma/client";

const ModifyForm = ({
  currRecord,
  onSubmit,
  onInvalid,
  projects,
}: {
  currRecord: z.infer<typeof AppliedRecord>;
  onSubmit: (data: z.infer<typeof AppliedRecord>) => void;
  onInvalid: (errors: any) => void;
  projects: Project[];
}) => {
  const form = useForm<z.infer<typeof AppliedRecord>>({
    resolver: zodResolver(AppliedRecord),
    defaultValues: {
      ...currRecord,
    },
  });

  return (
    <DialogContent className="sm:max-w-[425px] z-[999]">
      <DialogHeader className="hidden">
        <DialogTitle>Modify Timesheet</DialogTitle>
        <DialogDescription>
          Make Modification to Employee Timesheet Record
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit, onInvalid)}
          className="flex flex-col justify-center items-center z-[9999]"
        >
          <div className="space-y-8 flex flex-col bg-brown rounded-md items-center p-4">
            <h2 className="font-semibold text-2xl py-2 text-center">
              {currRecord.date.toLocaleString("en-US").split(",")[0]} Form
            </h2>
            <FormField
              control={form.control}
              name="project"
              render={({ field }) => (
                <FormItem className="flex flex-row gap-2 items-center justify-center w-72 z-[99999]">
                  <FormLabel className="w-24 font-semibold">Project</FormLabel>
                  <FormControl>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          className={cn(
                            "justify-between bg-white/80 w-full text-muted-foreground font-bolder",
                            {
                              "text-black": form.getValues().project,
                            },
                          )}
                        >
                          {(form.getValues().project &&
                            projects!.find(
                              (project) =>
                                project.id === form.getValues().project,
                            )!.name) ||
                            "Project"}
                          <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="z-[9999]">
                        <ScrollArea className="w-[200px] h-[150px]">
                          {projects!
                            .filter(
                              (proj) => proj.status !== ProjectStatus.inactive,
                            )
                            .map((project) => (
                              <DropdownMenuItem
                                key={project.id}
                                className={cn(
                                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                                  {
                                    "bg-zinc-100":
                                      project.id === form.getValues().project,
                                  },
                                )}
                                onClick={() => field.onChange(project.id)}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    project.id === form.getValues().project
                                      ? "opacity-100"
                                      : "opacity-0",
                                  )}
                                />
                                {project.name}
                              </DropdownMenuItem>
                            ))}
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
              name="activity"
              render={({ field }) => (
                <FormItem className="flex flex-row gap-2 items-center justify-center w-72">
                  <FormLabel className="w-24 font-semibold">Activity</FormLabel>
                  <FormControl>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          className={cn(
                            "justify-between bg-white/80 w-full text-muted-foreground",
                            {
                              "text-black": form.getValues().activity,
                            },
                          )}
                        >
                          {ACTIVITY_MAPPER[form.getValues().activity] ||
                            "Activity"}
                          <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="z-[9999]">
                        <ScrollArea className="w-[200px] h-[150px]">
                          {ACTIVITY.options.map((activity) => (
                            <DropdownMenuItem
                              key={activity.value}
                              className={cn(
                                "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                                {
                                  "bg-zinc-100":
                                    activity.value ===
                                    form.getValues().activity,
                                },
                              )}
                              onClick={() => field.onChange(activity.value)}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  activity.value === form.getValues().activity
                                    ? "opacity-100"
                                    : "opacity-0",
                                )}
                              />
                              {activity.label}
                            </DropdownMenuItem>
                          ))}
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
              name="hours"
              render={({ field }) => (
                <FormItem className="flex flex-row gap-2 items-center justify-center w-72">
                  <FormLabel className="w-24 font-semibold">Hours</FormLabel>
                  <FormControl>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          className={cn(
                            "justify-between bg-white/80 w-full text-muted-foreground",
                            {
                              "text-black": form.getValues().hours,
                            },
                          )}
                        >
                          {form.getValues().hours
                            ? form.getValues().hours.toString()
                            : "Hours"}
                          <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="z-[9999]">
                        <ScrollArea className="w-[200px] h-[150px]">
                          {HOURS.options.map((hour) => (
                            <DropdownMenuItem
                              key={hour.value}
                              className={cn(
                                "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                                {
                                  "bg-zinc-100":
                                    hour.label === form.getValues().hours,
                                },
                              )}
                              onClick={() => field.onChange(hour.label)}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  hour.label === form.getValues().hours
                                    ? "opacity-100"
                                    : "opacity-0",
                                )}
                              />
                              {hour.value}
                            </DropdownMenuItem>
                          ))}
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
              name="minutes"
              render={({ field }) => (
                <FormItem className="flex flex-row gap-2 items-center justify-center w-72">
                  <FormLabel className="w-24 font-semibold">Minutes</FormLabel>
                  <FormControl>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          className={cn(
                            "justify-between bg-white/80 w-full text-muted-foreground",
                            {
                              "text-black": form.getValues().minutes,
                            },
                          )}
                        >
                          {form.getValues().minutes
                            ? form.getValues().minutes.toString()
                            : "Minutes"}
                          <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="z-[9999]">
                        <ScrollArea className="w-[200px] h-[150px]">
                          {MINUTES.options.map((min) => (
                            <DropdownMenuItem
                              key={min.value}
                              className={cn(
                                "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                                {
                                  "bg-zinc-100":
                                    min.label === form.getValues().minutes,
                                },
                              )}
                              onClick={() => field.onChange(min.label)}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  min.label === form.getValues().minutes
                                    ? "opacity-100"
                                    : "opacity-0",
                                )}
                              />
                              {min.value}
                            </DropdownMenuItem>
                          ))}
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
              name="details"
              render={({ field }) => (
                <FormItem className="flex flex-row gap-2 justify-center items-center w-72">
                  <FormLabel className="w-24 font-semibold">Details</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Details of the activity"
                      {...field}
                      className={cn(
                        "justify-between bg-white/80 w-full text-muted-foreground grow font-bolder",
                        {
                          "text-black": form.getValues().details,
                        },
                      )}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogClose
              type="submit"
              className={buttonVariants({
                className: "text-sm w-full",
                variant: "default",
              })}
            >
              Submit
            </DialogClose>
          </div>
        </form>
      </Form>
    </DialogContent>
  );
};
export default ModifyForm;
