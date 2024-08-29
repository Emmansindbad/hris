"use client";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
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
  PROJECT_STATUS,
  PROJECT_STATUS_MAPPER,
} from "@/validators/option-validator";
import { ProjectStatus } from "@prisma/client";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CalendarIcon, Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { createProject, getAllProjects, updateProjectStatus } from "./actions";
import { toast } from "@/components/ui/use-toast";
import { format } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { queryClient } from "@/components/Provider";
import { useForm } from "react-hook-form";
import { ProjectSchema } from "./project";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";

type StatusUpdate = {
  id: string;
  status: ProjectStatus;
};

const Page = () => {
  const router = useRouter();
  const pathname = usePathname();

  const newParams = new URLSearchParams("project=all&status=all");

  useEffect(() => {
    router.replace(pathname + "?" + newParams.toString());
  }, []);

  const searchParams = useSearchParams();

  const form = useForm<z.infer<typeof ProjectSchema>>({
    resolver: zodResolver(ProjectSchema),
    defaultValues: {
      startDate: new Date(),
    },
  });

  const {
    data: projects,
    isLoading: isProjectsLoading,
    isError: error,
  } = useQuery({
    queryKey: ["all-projects-payrolls"],
    queryFn: async () => getAllProjects(),
    staleTime: 0,
  });

  const { mutate: addProject } = useMutation({
    mutationKey: ["add-project"],
    mutationFn: async (data: z.infer<typeof ProjectSchema>) =>
      createProject(data),
    onSuccess: async (data) => {
      toast({
        title: "Project Added Successfully",
        description: `Project ${data.name} Added Successfully`,
        className: "bg-green-600 text-white",
        variant: "default",
      });
      queryClient.invalidateQueries({ queryKey: ["all-projects"] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Error while adding record, please try again",
        variant: "destructive",
      });
    },
  });

  const { mutate: updateStatus } = useMutation({
    mutationKey: ["update-project-status"],
    mutationFn: async ({ statusUpdate }: { statusUpdate: StatusUpdate }) =>
      updateProjectStatus(statusUpdate.id, statusUpdate.status),
    onSuccess: async (statusUpdate) => {
      toast({
        title: `Project Updated Successfully`,
        description: `Project Updated Successfully with status ${PROJECT_STATUS_MAPPER[statusUpdate.status]}`,
        className: "bg-green-600 text-white",
        variant: "default",
      });
      queryClient.invalidateQueries({ queryKey: ["all-projects"] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Error while adding record, please try again",
        variant: "destructive",
      });
    },
  });

  if (isProjectsLoading) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <Loader2 className="w-10 h-10 text-black/80 animate-spin" />
        <p className="text-black/80 text-2xl">Loading Projects Data... </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">
          Error Loading Data, Try Again Later
        </p>
      </div>
    );
  }

  if (projects && projects.length === 0) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">No Projects Found</p>
      </div>
    );
  }
  if (!projects) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-3.5rem-1px)]">
        <p className="text-black/80 text-2xl">No Projects Found</p>
      </div>
    );
  }

  const onSubmit = async (data: z.infer<typeof ProjectSchema>) => {
    addProject(data);
  };

  const onInvalid = (errors: any) => {
    toast({
      title: "Error",
      description: "Please fill all the required fields",
      variant: "destructive",
    });
  };

  return (
    <MaxWidthWrapper className="flex flex-col gap-2">
      <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-start my-5">
        <div className="relative flex flex-col gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-full justify-between"
              >
                {projects.find(
                  (project) => project.id === searchParams.get("project"),
                )?.name || "All Projects"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all-projects"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100 justify-start",
                  {
                    "bg-zinc-100": "all" === searchParams.get("project"),
                  },
                )}
                onClick={() => {
                  newParams.set("project", "all");
                  router.replace(pathname + "?" + newParams.toString());
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    searchParams.get("project") === "all"
                      ? "opacity-100"
                      : "opacity-0",
                  )}
                />
                All
              </DropdownMenuItem>
              {projects.map((project) => (
                <DropdownMenuItem
                  key={project.id}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100 justify-start",
                    {
                      "bg-zinc-100": project.id === searchParams.get("project"),
                    },
                  )}
                  onClick={() => {
                    newParams.set("project", project.id);
                    router.replace(pathname + "?" + newParams.toString());
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      project.id === searchParams.get("project")
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                  {project.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="relative flex flex-col gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-full justify-between"
              >
                {searchParams.get("status") !== "all"
                  ? PROJECT_STATUS_MAPPER[
                      searchParams.get("status") as ProjectStatus
                    ]
                  : "Status"}
                <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                key={"all"}
                className={cn(
                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100 justify-start",
                  {
                    "bg-zinc-100": "all" === searchParams.get("status"),
                  },
                )}
                onClick={() => {
                  newParams.set("status", "all");
                  router.replace(pathname + "?" + newParams.toString());
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    searchParams.get("status") === "all"
                      ? "opacity-100"
                      : "opacity-0",
                  )}
                />
                All
              </DropdownMenuItem>
              {PROJECT_STATUS.options.map((option) => (
                <DropdownMenuItem
                  key={option.label}
                  className={cn(
                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100 justify-start",
                    {
                      "bg-zinc-100":
                        option.value === searchParams.get("status"),
                    },
                  )}
                  onClick={() => {
                    newParams.set("status", option.value);
                    router.replace(pathname + "?" + newParams.toString());
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      option.value === searchParams.get("status")
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="default">Add New Project</Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-[425px] z-[999]">
            <DialogHeader className="hidden">
              <DialogTitle>New Project</DialogTitle>
              <DialogDescription>Add New Project</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit, onInvalid)}
                className="flex flex-col justify-center items-center z-[9999]"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="flex flex-row gap-2 items-center justify-center w-80">
                      <FormLabel className="w-32 font-semibold">Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Project Name"
                          {...field}
                          className="w-full bg-white/80"
                          onChange={field.onChange}
                          value={field.value}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem className="flex flex-row gap-2 items-center justify-center w-80">
                      <FormLabel className="w-32 font-semibold">
                        Status
                      </FormLabel>
                      <FormControl>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="outline"
                              role="combobox"
                              className={cn(
                                "justify-between bg-white/80 w-full text-muted-foreground",
                                {
                                  "text-black": form.getValues().status,
                                },
                              )}
                            >
                              {PROJECT_STATUS_MAPPER[form.getValues().status] ||
                                "Status"}
                              <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="z-[9999]">
                            <ScrollArea className="w-[200px] h-[130px]">
                              {PROJECT_STATUS.options.map((status) => (
                                <DropdownMenuItem
                                  key={status.value}
                                  className={cn(
                                    "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                                    {
                                      "bg-zinc-100":
                                        status.value ===
                                        form.getValues().status,
                                    },
                                  )}
                                  onClick={() => field.onChange(status.value)}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      status.value === form.getValues().status
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {status.label}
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
                  name="startDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-row gap-2 items-center justify-center w-80">
                      <FormLabel className="w-32 font-semibold">
                        Start Date
                      </FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "justify-between bg-white/80 w-full text-muted-foreground",
                                !field.value && "text-muted-foreground",
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-auto p-0 z-[9999]"
                          align="start"
                        >
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date > new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="endDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-row gap-2 items-center justify-center w-80">
                      <FormLabel className="w-32 font-semibold flex">
                        End Date <sup>[*]</sup>
                      </FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "justify-between bg-white/80 w-full text-muted-foreground",
                                !field.value && "text-muted-foreground",
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-auto p-0 z-[9999]"
                          align="start"
                        >
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date > new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="flex flex-row gap-2 justify-center items-center w-80">
                      <FormLabel className="w-32 font-semibold">
                        Description
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Description of the project"
                          {...field}
                          className={cn(
                            "justify-between bg-white/80 w-full text-muted-foreground grow font-bolder",
                            {
                              "text-black": form.getValues().description,
                            },
                          )}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormMessage className="text-black text-left w-full px-8 my-4">
                  [*] - Optional Field
                </FormMessage>
                <DialogClose
                  type="submit"
                  className={buttonVariants({
                    className: "text-sm w-full my-4",
                    variant: "default",
                  })}
                >
                  Submit
                </DialogClose>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
      <MaxWidthWrapper>
        <Table className="font-semibold">
          <TableHeader>
            <TableRow className="font-semibold">
              <TableHead className="w-96">Name</TableHead>
              <TableHead className="w-64">Start Date</TableHead>
              <TableHead className="w-64">Status</TableHead>
              <TableHead className="w-64">Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="">
            {projects
              .filter((project) => {
                if (
                  searchParams.get("project") !== "all" &&
                  searchParams.get("status") !== "all"
                ) {
                  return (
                    project.id === searchParams.get("project") &&
                    project.status === searchParams.get("status")
                  );
                }
                if (searchParams.get("project") !== "all") {
                  return project.id === searchParams.get("project");
                }
                if (searchParams.get("status") !== "all") {
                  return project.status === searchParams.get("status");
                }
                return true;
              })!
              .sort((a, b) => a.startDate.getTime() - b.startDate.getTime())
              .map((project) => {
                return (
                  <TableRow key={project.id}>
                    <TableCell>{project.name}</TableCell>
                    <TableCell>
                      {project.startDate.toISOString().substring(0, 10)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            role="combobox"
                            className={cn("justify-between bg-white/80 w-36")}
                          >
                            {PROJECT_STATUS_MAPPER[project.status]}
                            <ChevronsUpDown className="ml-4 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <ScrollArea className="w-[150px] h-[130px] bg-white text-black rounded-md">
                            {PROJECT_STATUS.options.map((status) => (
                              <DropdownMenuItem
                                key={status.value}
                                className={cn(
                                  "flex text-sm gap-1 items-center p-1.5 cursor-default hover:bg-zinc-100",
                                  {
                                    "bg-zinc-100":
                                      status.value === project.status,
                                  },
                                )}
                                onClick={() =>
                                  updateStatus({
                                    statusUpdate: {
                                      id: project.id,
                                      status: status.value as ProjectStatus,
                                    },
                                  })
                                }
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    status.value === project.status
                                      ? "opacity-100"
                                      : "opacity-0",
                                  )}
                                />
                                {status.label}
                              </DropdownMenuItem>
                            ))}
                          </ScrollArea>
                        </DropdownMenuContent>
                      </DropdownMenu>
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
                          {project.description}
                        </PopoverContent>
                      </Popover>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </MaxWidthWrapper>
    </MaxWidthWrapper>
  );
};
export default Page;
