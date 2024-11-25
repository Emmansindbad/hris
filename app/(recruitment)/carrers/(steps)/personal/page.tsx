"use client";
import { queryClient } from "@/components/Provider";
import { useToast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { notFound, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { PersonalInfo } from "./personalRecord";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import { COUNTRIES } from "./countries";
import {
  EMPL_TYPE,
  END_WORK_TIME,
  GENDER,
  START_WORK_TIME,
} from "@/validators/option-validator";

interface PageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
}

const Page = ({ searchParams }: PageProps) => {
  const { job } = searchParams;
  const router = useRouter();

  if (!job || typeof job !== "string") {
    return notFound();
  }
  const form = useForm<z.infer<typeof PersonalInfo>>({
    resolver: zodResolver(PersonalInfo),
  });

  const { toast } = useToast();

  const { mutate: addNewApplicant } = useMutation({
    mutationKey: ["new-applicant"],
    mutationFn: async (data: z.infer<typeof PersonalInfo>) => {
      return { id: 1 };
    },
    // addRecord({ record: data }),
    onSuccess: async ({ id }) => {
      form.reset();
      router.push(`/carrers/education?job=${job}&record=${id}`);
    },
    onError: (e: any) => {
      console.log(e);
      console.log("HERE");
      toast({
        title: "Error",
        description:
          "Error adding your personal information, check the required fields and try again.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: z.infer<typeof PersonalInfo>) {
    if (data.starWorkTime !== "Any" && data.endWorkTime !== "Any") {
      const startTime = parseInt(data.starWorkTime.split(":")[0]);
      const endTime = parseInt(data.endWorkTime.split(":")[0]);
      console.log(startTime, endTime);
      if (
        Math.abs(startTime - endTime) > 8 ||
        Math.abs(startTime - endTime) < 4
      ) {
        toast({
          title: "Error",
          description:
            "Time difference between start and end time must be between 4 and 8 hours.",
          variant: "destructive",
        });
        return;
      }
    }
    addNewApplicant(data);
  }

  const onInvalid = (e: any) => {
    console.log(e);
    console.log(form.getValues());
    toast({
      title: "Error",
      description:
        "Error adding your personal information, check the required fields and try again.",
      variant: "destructive",
    });
  };
  const applicationDate = new Date(Date.now());

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, onInvalid)}
        className="flex flex-col justify-center items-center py-8 gap-4"
      >
        <div className="flex flex-row justify-center items-center w-full gap-20">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem className="flex flex-col justify-center items-start w-72">
                <FormLabel className="w-32 font-semibold">Full Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="John Doe"
                    {...field}
                    className={cn("justify-between bg-white/80 w-full grow", {
                      "text-muted-foreground": !form.watch("fullName"),
                    })}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem className="flex flex-col items-start justify-center w-72">
                <FormLabel className="w-32 font-semibold">Gender</FormLabel>
                <FormControl>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn("w-full justify-between font-normal", {
                          "text-muted-foreground": !form.watch("gender"),
                        })}
                      >
                        {form.watch("gender") ?? "Select Gender"}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-0 h-48">
                      <Command>
                        <CommandInput placeholder="Search Gender" />
                        <CommandList>
                          <CommandEmpty>Select Gender</CommandEmpty>
                          <CommandGroup>
                            {GENDER.options.map((gender) => (
                              <CommandItem
                                value={gender.value}
                                key={gender.value}
                                onSelect={() => {
                                  field.onChange(gender.value);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    gender.value === form.watch("gender")
                                      ? "opacity-100"
                                      : "opacity-0",
                                  )}
                                />
                                {gender.label}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex flex-row justify-center items-center w-full gap-20">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="flex flex-col justify-center items-start w-72">
                <FormLabel className="w-32 font-semibold">Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Email"
                    {...field}
                    className={cn(
                      "justify-between bg-white/80 w-full grow font-bolder",
                      {
                        "text-muted-foreground": !form.watch("email"),
                      },
                    )}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem className="flex flex-col justify-center items-start w-72">
                <FormLabel className="w-32 font-semibold">Phone</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Phone Number"
                    {...field}
                    type="tel"
                    className={cn("justify-between bg-white/80 w-full grow", {
                      "text-muted-foreground": !form.watch("phoneNumber"),
                    })}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex flex-row justify-center items-center w-full gap-20">
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem className="flex flex-col items-start justify-center w-72">
                <FormLabel className="w-32 font-semibold">Country</FormLabel>
                <FormControl>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn("w-full justify-between font-normal", {
                          "text-muted-foreground": !form.watch("country"),
                        })}
                      >
                        {COUNTRIES.options.find(
                          (country) => country.value === form.watch("country"),
                        )?.label ?? "Select Country"}
                        <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[300px] p-0 h-48">
                      <Command>
                        <CommandInput placeholder="Search Country" />
                        <CommandList>
                          <CommandEmpty>Select Country</CommandEmpty>
                          <CommandGroup>
                            {COUNTRIES.options.map((country) => (
                              <CommandItem
                                value={country.label}
                                key={country.value}
                                onSelect={() => {
                                  field.onChange(country.value);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    country.value === form.watch("country")
                                      ? "opacity-100"
                                      : "opacity-0",
                                  )}
                                />
                                {country.label}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem className="flex flex-col justify-center items-start w-72">
                <FormLabel className="w-32 font-semibold">City</FormLabel>
                <FormControl>
                  <Input
                    placeholder="City"
                    {...field}
                    className={cn(
                      "justify-between bg-white/80 w-full grow font-bolder",
                      {
                        "text-muted-foreground": !form.watch("city"),
                      },
                    )}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex flex-row justify-center items-center w-full gap-20">
          <FormField
            control={form.control}
            name="employmentTypePref"
            render={({ field }) => (
              <FormItem className="flex flex-col items-start justify-center w-72">
                <FormLabel className="w-48 font-semibold">
                  Employment Prefernces
                </FormLabel>
                <FormControl>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn("w-full justify-between font-normal", {
                          "text-muted-foreground":
                            !form.watch("employmentTypePref"),
                        })}
                      >
                        {form.watch("employmentTypePref") ??
                          "Select Employment Type"}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[300px] p-0 h-40">
                      <Command>
                        <CommandInput placeholder="Search Employment Types " />
                        <CommandList>
                          <CommandEmpty>No Results.</CommandEmpty>
                          <CommandGroup>
                            {EMPL_TYPE.options.map((type) => (
                              <CommandItem
                                value={type.value}
                                key={type.value}
                                onSelect={() => {
                                  field.onChange(type.value);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    type.value ===
                                      form.watch("employmentTypePref")
                                      ? "opacity-100"
                                      : "opacity-0",
                                  )}
                                />
                                {type.label}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex flex-row gap-8">
            <FormField
              control={form.control}
              name="starWorkTime"
              render={({ field }) => (
                <FormItem className="flex flex-col items-start justify-center w-32">
                  <FormLabel className="w-32 font-semibold">
                    Start Time
                  </FormLabel>
                  <FormControl>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          className={cn("w-full justify-between font-normal", {
                            "text-muted-foreground":
                              !form.watch("starWorkTime"),
                          })}
                        >
                          {form.watch("starWorkTime") ?? "Start Time"}
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-36 p-0 h-48">
                        <Command>
                          <CommandInput placeholder="Search Time" />
                          <CommandList>
                            <CommandEmpty>No Results.</CommandEmpty>
                            <CommandGroup>
                              {START_WORK_TIME.options.map((start) => (
                                <CommandItem
                                  value={start.value}
                                  key={start.value}
                                  onSelect={() => {
                                    field.onChange(start.value);
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      start.value === form.watch("starWorkTime")
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {start.label}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="endWorkTime"
              render={({ field }) => (
                <FormItem className="flex flex-col items-start justify-center w-32">
                  <FormLabel className="w-32 font-semibold">End Time</FormLabel>
                  <FormControl>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          className={cn("w-full justify-between font-normal", {
                            "text-muted-foreground": !form.watch("endWorkTime"),
                          })}
                        >
                          {form.watch("endWorkTime") ?? "End Time"}
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-36 p-0 h-48">
                        <Command>
                          <CommandInput placeholder="Search Gender" />
                          <CommandList>
                            <CommandEmpty>No Results.</CommandEmpty>
                            <CommandGroup>
                              {END_WORK_TIME.options.map((end) => (
                                <CommandItem
                                  value={end.value}
                                  key={end.value}
                                  onSelect={() => {
                                    field.onChange(end.value);
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      end.value === form.watch("endWorkTime")
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {end.label}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className="flex flex-row justify-center items-center gap-20">
          <FormField
            control={form.control}
            name="linkedIn"
            render={({ field }) => (
              <FormItem className="flex flex-col justify-center items-start w-72">
                <FormLabel className="w-32 font-semibold">LinkedIn</FormLabel>
                <FormControl>
                  <Input
                    placeholder="https://linkedin.com/in/.."
                    {...field}
                    onChange={(e) => {
                      if (e.target.value === "") {
                        field.onChange(undefined);
                        return;
                      }
                      field.onChange(e.target.value);
                    }}
                    defaultValue={""}
                    className={cn(
                      "justify-between bg-white/80 w-full grow font-bolder",
                      {
                        "text-muted-foreground": !form.watch("linkedIn"),
                      },
                    )}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="portfolio"
            render={({ field }) => (
              <FormItem className="flex flex-col justify-center items-start w-72">
                <FormLabel className="w-32 font-semibold">
                  Portfolio / GitHub
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="https://github.com/..."
                    {...field}
                    onChange={(e) => {
                      if (e.target.value === "") {
                        field.onChange(undefined);
                        return;
                      }
                      field.onChange(e.target.value);
                    }}
                    className={cn(
                      "justify-between bg-white/80 w-full grow font-bolder",
                      {
                        "text-muted-foreground": !form.watch("portfolio"),
                      },
                    )}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button
          type="submit"
          className={buttonVariants({
            variant: "default",
            className: "text-md w-96 my-4 bg-blue-700",
          })}
          onClick={() => form.handleSubmit(onSubmit, onInvalid)}
        >
          Submit
        </Button>
      </form>
    </Form>
  );
};

export default Page;
