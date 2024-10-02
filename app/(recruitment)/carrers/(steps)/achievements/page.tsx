"use client";
import { useToast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { notFound, useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { z } from "zod";
import { AchievementsInfo } from "./achRecord";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon } from "lucide-react";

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
  const form = useForm<z.infer<typeof AchievementsInfo>>({
    resolver: zodResolver(AchievementsInfo),
    defaultValues: {
      achievements: [
        {
          title: "",
          description: "",
          date: undefined,
        },
      ],
    },
  });

  const { toast } = useToast();

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "achievements",
  });

  const { mutate: addNewProj } = useMutation({
    mutationKey: ["new-applicant"],
    mutationFn: async (data: z.infer<typeof AchievementsInfo>) => {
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
          "Error adding your projects information, check the required fields and try again.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: z.infer<typeof AchievementsInfo>) {
    addNewProj(data);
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

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, onInvalid)}
        className="flex flex-col justify-center items-center py-8 gap-4"
      >
        {fields.map((field, index) => (
          <div key={field.id} className="w-full">
            <h2 className="font-semibold text-2xl">
              Experience {index + 1} <sup>[optional]</sup>
            </h2>

            {/* Title Field */}
            <div className="grid grid-cols-3 justify-center items-center w-full gap-12 my-8">
              <FormField
                control={form.control}
                name={`achievements.${index}.title`} // Field names with index
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-center items-start w-72">
                    <FormLabel className="w-32 font-semibold">Title</FormLabel>
                    <FormControl>
                      <Input
                        className={cn(
                          "justify-between bg-white/80 w-full grow",
                        )}
                        {...field}
                        placeholder="Enter project title"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name={`achievements.${index}.date`} // Field names with index
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-center items-start w-72">
                    <FormLabel className="w-32 font-semibold">Date</FormLabel>
                    <FormControl>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-[280px] justify-start text-left font-normal",
                              !field.value && "text-muted-foreground",
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`achievements.${index}.description`}
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-center items-start w-72">
                    <FormLabel className="w-32 font-semibold">
                      Description
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        className={cn(
                          "justify-between bg-white/80 w-full grow",
                        )}
                        placeholder="Enter project description"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Description Field */}

            <div className="flex flex-row justify-end w-full">
              <Button
                type="button"
                variant="destructive"
                className="my-4"
                onClick={() => remove(index)} // Remove project at index
              >
                Remove Achievement
              </Button>
            </div>
            <hr className="my-4" />
          </div>
        ))}

        {/* Button to add new project */}
        <div className="flex flex-row items-center justify-end w-full gap-8">
          <Button
            type="button"
            variant="outline"
            className=""
            onClick={() =>
              append({
                title: "",
                description: "",
                date: new Date(Date.now()),
              })
            }
          >
            Add New Achievement
          </Button>

          <Button
            type="submit"
            className={buttonVariants({
              variant: "default",
              className: "bg-blue-700 text-white",
            })}
          >
            Submit
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default Page;
