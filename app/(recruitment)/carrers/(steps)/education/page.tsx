"use client";
import { useToast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { notFound, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { z } from "zod";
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
import { DEGREES, MAJORS } from "@/validators/option-validator";
import { EduInfo } from "./educationRecord";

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
  const form = useForm<z.infer<typeof EduInfo>>({
    resolver: zodResolver(EduInfo),
  });

  const { toast } = useToast();

  const { mutate: addNewApplicant } = useMutation({
    mutationKey: ["new-applicant"],
    mutationFn: async (data: z.infer<typeof EduInfo>) => {
      return { id: 1 };
    },
    // addRecord({ record: data }),
    onSuccess: async ({ id }) => {
      form.reset();
      router.push(`/carrers/experience?job=${job}&record=${id}`);
    },
    onError: () => {
      toast({
        title: "Error",
        description:
          "Error adding your personal information, check the required fields and try again.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: z.infer<typeof EduInfo>) {
    addNewApplicant(data);
  }

  const onInvalid = (_: any) => {
    toast({
      title: "Error",
      description:
        "Error adding your personal information, check the required fields and try again.",
      variant: "destructive",
    });
  };
  const applicationDate = new Date(Date.now());
  console.log(form.watch());

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, onInvalid)}
        className="flex flex-col justify-center items-center py-8 gap-4"
      >
        <div className="flex flex-row justify-center items-center w-full gap-20">
          <FormField
            control={form.control}
            name="institution"
            render={({ field }) => (
              <FormItem className="flex flex-col justify-center items-start w-72">
                <FormLabel className="w-32 font-semibold">
                  Institution
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="KFUPM"
                    {...field}
                    className={cn(
                      "justify-between text-black bg-white/80 w-full grow",
                      {
                        "text-muted-foreground": !field.value,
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
            name="major"
            render={({ field }) => (
              <FormItem className="flex flex-col items-start justify-center w-72">
                <FormLabel className="w-32 font-semibold">Major</FormLabel>
                <FormControl>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn("w-full justify-between font-normal", {
                          "text-muted-foreground": !field.value,
                        })}
                      >
                        {MAJORS.options.find(
                          (major) => major.value === field.value,
                        )?.label ?? "Select Major"}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[300px] p-0">
                      <Command>
                        <CommandInput placeholder="Search Gender" />
                        <CommandList>
                          <CommandEmpty>Select Major</CommandEmpty>
                          <CommandGroup>
                            {MAJORS.options.map((major) => (
                              <CommandItem
                                value={major.label}
                                key={major.value}
                                onSelect={() => {
                                  field.onChange(major.value);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    major.value === field.value
                                      ? "opacity-100"
                                      : "opacity-0",
                                  )}
                                />
                                {major.label}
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
            name="degree"
            render={({ field }) => (
              <FormItem className="flex flex-col items-start justify-center w-72">
                <FormLabel className="w-32 font-semibold">Degree</FormLabel>
                <FormControl>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn("w-full justify-between font-normal", {
                          "text-muted-foreground": !field.value,
                        })}
                      >
                        {DEGREES.options.find(
                          (deg) => deg.value === field.value,
                        )?.label ?? "Select Degree"}
                        <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[300px] p-0">
                      <Command>
                        <CommandInput placeholder="Select Degree" />
                        <CommandList>
                          <CommandEmpty>Select Degree</CommandEmpty>
                          <CommandGroup>
                            {DEGREES.options.map((deg) => (
                              <CommandItem
                                value={deg.label}
                                key={deg.value}
                                onSelect={() => {
                                  console.log(deg.value);
                                  field.onChange(deg.value);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    deg.value === field.value
                                      ? "opacity-100"
                                      : "opacity-0",
                                  )}
                                />
                                {deg.label}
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
            name="graduationDate"
            render={({ field }) => (
              <FormItem className="flex flex-col items-start justify-center w-72">
                <FormLabel className="w-32 font-semibold">
                  Graduation Date
                </FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn("w-full justify-between font-normal", {
                          "text-muted-foreground": !field.value,
                        })}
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
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) => date < new Date("2000-01-01")}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex flex-row justify-center items-center w-full gap-20">
          <FormField
            control={form.control}
            name="outOf"
            render={({ field }) => (
              <FormItem className="flex flex-col items-start justify-center w-72">
                <FormLabel className="w-32 font-semibold">GPA Out Of</FormLabel>
                <FormControl>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn("w-full justify-between font-normal", {
                          "text-muted-foreground": !field.value,
                        })}
                      >
                        {[4, 5, 100].find((deg) => deg === field.value) ??
                          "Select GPA"}
                        <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[300px] p-0">
                      <Command>
                        <CommandInput placeholder="Select GPA" />
                        <CommandList>
                          <CommandEmpty>Select GPA</CommandEmpty>
                          <CommandGroup>
                            {[4, 5, 100].map((deg) => (
                              <CommandItem
                                value={`${deg}`}
                                key={deg}
                                onSelect={() => {
                                  field.onChange(deg);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    deg === field.value
                                      ? "opacity-100"
                                      : "opacity-0",
                                  )}
                                />
                                {deg}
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
            name="gpa"
            render={({ field }) => (
              <FormItem className="flex flex-col justify-center items-start w-72">
                <FormLabel className="w-32 font-semibold">GPA</FormLabel>
                <FormControl>
                  <Input
                    placeholder="3.87"
                    step={0.1}
                    type="number"
                    max={form.watch("outOf")}
                    {...field}
                    className={cn("justify-between bg-white/80 w-full grow", {
                      "text-muted-foreground": !field.value,
                    })}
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
