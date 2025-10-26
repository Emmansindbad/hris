"use client";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { DEPARTMENT, JOB_STATUS } from "@/validators/option-validator";
import { ApplicationType, Department, Position } from "@prisma/client";
import {
  BriefcaseBusiness,
  Building,
  Calendar,
  Check,
  ChevronsUpDown,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo } from "react";

const JOB = {
  id: "1",
  title: "Software Engineer",
  department: Department.Development,
  type: ApplicationType.fulltime,
  responsibilities: ["Build web applications", "Write clean code", "Test code"],
  requirements: ["3+ years experience", "React knowledge", "TypeScript proficiency"],
  skills: ["React", "TypeScript", "Node.js"],
  niceToHave: ["AWS knowledge", "Docker experience"],
  otherInfo:
    "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis architecto quo exercitationem earum necessitatibus dolorum dolorem, eveniet maxime ex velit ipsum repudiandae molestiae iusto impedit consequatur magnam vel fugiat ducimus.",
  createdAt: new Date(),
  updatedAt: new Date(),
  availableSlots: 2,
  description:
    "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
  about:
    "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
} as Position;

const JOBS = [
  JOB,
  {
    id: "2",
    title: "AI Engineer",
    department: Department.Marketing,
    type: ApplicationType.fulltime,
    responsibilities: ["Build AI models", "Optimize models", "Deploy models"],
    requirements: ["5+ years experience", "Python knowledge", "Machine Learning expertise"],
    skills: ["Python", "TensorFlow", "PyTorch"],
    niceToHave: ["MLOps knowledge", "Docker experience"],
    otherInfo:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis architecto quo exercitationem earum necessitatibus dolorum dolorem, eveniet maxime ex velit ipsum repudiandae molestiae iusto impedit consequatur magnam vel fugiat ducimus.",
    createdAt: new Date(),
    updatedAt: new Date(),
    availableSlots: 1,
    description:
      "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
    about:
      "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
  },
] as Position[];

const Page = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const initialParams = new URLSearchParams(searchParams.toString());
    router.replace(pathname + "?" + initialParams.toString());
  }, []);

  const updateSearchParams = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    router.replace(pathname + "?" + newParams.toString());
  };

  const filterRecords = () => {
    let filteredRecords = JOBS;
    if (!filteredRecords) return [];
    if (searchParams.get("q")) {
      filteredRecords = filteredRecords.filter((record) =>
        record.title.includes(searchParams.get("q")!),
      );
    }
    if (searchParams.get("loc")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.id === searchParams.get("loc"),
      );
    }
    if (searchParams.get("dept")) {
      filteredRecords = filteredRecords.filter(
        (record) => record.department === searchParams.get("dept"),
      );
    }
    return filteredRecords;
  };

  const filteredRecords = useMemo(() => filterRecords(), [searchParams]);

  const uniqueJobsByName = useMemo(() => {
    const uniqueJobs = new Map<string, any>();
    JOBS.forEach((job) => {
      uniqueJobs.set(job.title, job);
    });
    return Array.from(uniqueJobs.values());
  }, [JOBS]);
  return (
    <div className="flex flex-col w-full justify-center items-center">
      <div className="flex flex-col md:flex-row lg:flex-row gap-1.5 py-4 justify-center items-start my-5">
        <div className="relative flex flex-col gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className={cn(
                  "w-[200px] justify-between",
                  !searchParams.get("q") && "text-muted-foreground",
                )}
              >
                {searchParams.get("q") || "Search By Keyword"}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <Command>
                <CommandInput placeholder="Search By Keyword" />
                <CommandList>
                  <CommandEmpty>All Jobs</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value="All Jobs"
                      key="all"
                      onSelect={() => {
                        updateSearchParams("q", null);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          !searchParams.get("q") ? "opacity-100" : "opacity-0",
                        )}
                      />
                      All Jobs
                    </CommandItem>
                    {uniqueJobsByName.map((job) => (
                      <CommandItem
                        value={job.title}
                        key={job.id}
                        onSelect={() => {
                          updateSearchParams("q", job.title);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            job.title === searchParams.get("q")
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        {job.title}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
        <div className="relative flex flex-col gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className={cn(
                  "w-[200px] justify-between",
                  !searchParams.get("dept") && "text-muted-foreground",
                )}
              >
                {DEPARTMENT.options.find(
                  (dept) => dept.value === searchParams.get("dept"),
                )?.label || "All Departments"}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <Command>
                <CommandInput placeholder="Search By Department " />
                <CommandList>
                  <CommandEmpty>All Department</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value="All Departments"
                      key="all"
                      onSelect={() => {
                        updateSearchParams("dept", null);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          !searchParams.get("emp")
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                      All Departments
                    </CommandItem>
                    {DEPARTMENT.options.map((dept) => (
                      <CommandItem
                        value={dept.label}
                        key={dept.value}
                        onSelect={() => {
                          updateSearchParams("dept", dept.value);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            dept.value === searchParams.get("dept")
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        {dept.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
        <div className="relative flex flex-col gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className={cn(
                  "w-[200px] justify-between",
                  !searchParams.get("type") && "text-muted-foreground",
                )}
              >
                {JOB_STATUS.options.find(
                  (status) => status.value === searchParams.get("type"),
                )?.label || "All Types"}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <Command>
                <CommandInput placeholder="Search By Type" />
                <CommandList>
                  <CommandEmpty>All Types</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value="All Type"
                      key="all"
                      onSelect={() => {
                        updateSearchParams("type", null);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          !searchParams.get("type")
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                      All Types
                    </CommandItem>
                    {JOB_STATUS.options.map((status) => (
                      <CommandItem
                        value={status.label}
                        key={status.value}
                        onSelect={() => {
                          updateSearchParams("type", status.value);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            status.value === searchParams.get("type")
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        {status.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
      </div>
      <div className="flex flex-col gap-10 my-5 w-full">
        {filteredRecords.map((job) => (
          <Card
            className="w-full border p-4 shadow bg-brown flex-col justify-start items-center text-[0.9rem]"
            key={job.id}
          >
            <CardContent className="p-0 w-full">
              <div className="flex">
                <div className="flex flex-col justify-center items-start gap-4 w-96 justify-self-start self-start">
                  <h2 className="text-black/80 w-full text-2xl font-semibold">
                    {job.title}
                  </h2>
                  <h2 className="flex gap-2 text-lg w-full items-center">
                    <Building />
                    {job.department} Department
                  </h2>
                  <h2 className="flex gap-2 text-lg w-full items-center">
                    <BriefcaseBusiness />
                    {JOB_STATUS.options.find((t) => t.value === job.type)?.label}
                  </h2>
                  <div className="flex gap-2 text-lg text-muted-foreground w-full items-center">
                    <Calendar />
                    <h4>
                      Posted at {job.createdAt.toISOString().substring(0, 10)}
                    </h4>
                  </div>
                </div>
                <div className="w-full flex-1">
                  <h2 className="text-black/80 w-full text-2xl font-semibold">
                    Description
                  </h2>
                  <div className="w-full h-[180px] rounded-lg py-4">
                    <h2 className="inline gap-2 text-lg overflow-ellipsis">
                      {job.description.substring(0, 330)}...{" "}
                    </h2>
                    <Link
                      className="inline gap-2 text-lg text-blue-700"
                      href={`/carrers/${job.id}`}
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-row justify-end pb-0">
              <Link
                href={`/carrers/personal?job=${job.id}`}
                className={buttonVariants({
                  className: "bg-blue-600 w-48 text-lg",
                })}
              >
                Apply
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};
export default Page;
