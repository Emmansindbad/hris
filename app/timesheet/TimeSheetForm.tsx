"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import { ProjectStatus } from "@prisma/client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import {
  ACTIVITY,
  ACTIVITY_MAPPER,
  HOURS,
  MINUTES,
} from "@/validators/option-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { addRecord, getProjects } from "./actions";
import { useMutation, useQuery } from "@tanstack/react-query";
import { RecordSchema } from "./record";
import { useEffect } from "react";
import { queryClient } from "@/components/Provider";
import { Project } from "@prisma/client";

const TimeSheetForm = () => {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    router.replace(pathname + "?tab=form");
  }, []);

  const form = useForm<z.infer<typeof RecordSchema>>({
    resolver: zodResolver(RecordSchema),
    defaultValues: {
      employeeId: "S0000002",
      date: new Date(),
    },
  });

  const {
    data: projects,
    isLoading: projectsLoading,
    isError: projectsError,
  } = useQuery({
    queryKey: ["project-list"],
    queryFn: async () => getProjects() as Promise<Project[]>,
    refetchInterval: 1000,
  });

  const { toast } = useToast();

  const { mutate: addNewRecord } = useMutation({
    mutationKey: ["add-record"],
    mutationFn: async (data: z.infer<typeof RecordSchema>) =>
      addRecord({ record: data }),
    onSuccess: async () => {
      toast({
        title: `Record Added Successfully`,
        description: `Record Added Successfully with`,
        className: "bg-green-600 text-white",
        variant: "default",
      });
      form.reset();
      queryClient.invalidateQueries({
        queryKey: [
          "detailed-records-admin",
          "recordsPageEmployee-Admin",
          "recordsDetailed-TS-Emp",
          "employeeRecordsPage-Emp",
        ],
      });
      router.push("/timesheet?tab=records");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Error while adding record, please try again",
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: z.infer<typeof RecordSchema>) {
    addNewRecord(data);
  }

  const onInvalid = (errors: any) => {
    console.log(errors);
    toast({
      title: "Error",
      description: `Error while adding / updating record, please try again ${errors.message}`,
      variant: "destructive",
    });
  };
  const date = new Date(Date.now());

  if (projectsLoading) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Employees Data</p>
      </div>
    );
  }
  if (projectsError) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">Error Loading Data</p>
      </div>
    );
  }
  console.log(form.getValues());

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, onInvalid)}
        className="flex flex-col justify-center items-center"
      >
        <div className="space-y-8 flex flex-col bg-brown rounded-md items-center p-4">
          <h2 className="font-semibold text-2xl py-2 text-center">
            {date.toLocaleString("en-US").split(",")[0]} Form
          </h2>
          <FormField
            control={form.control}
            name="project"
            render={({ field }) => (
              <FormItem className="flex flex-row gap-2 items-center justify-center w-72">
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
                    <DropdownMenuContent>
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
                    <DropdownMenuContent>
                      <ScrollArea className="w-[200px] h-[150px]">
                        {ACTIVITY.options.map((activity) => (
                          <DropdownMenuItem
                            key={activity.value}
                            className={cn(
                              "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                              {
                                "bg-zinc-100":
                                  activity.value === form.getValues().activity,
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
                    <DropdownMenuContent>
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
                    <DropdownMenuContent>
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
          <Button
            type="submit"
            className={buttonVariants({
              className: "text-sm w-full",
              variant: "default",
            })}
            onClick={() => form.handleSubmit(onSubmit, onInvalid)}
          >
            Submit
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default TimeSheetForm;
