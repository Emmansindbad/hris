"use client";
import { useToast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { notFound, useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { ProjectInfo } from "./projectsRecord";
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
  const form = useForm<z.infer<typeof ProjectInfo>>({
    resolver: zodResolver(ProjectInfo),
    defaultValues: {
      projects: [
        {
          title: "",
          description: "",
          outcome: "",
          role: "",
        },
      ],
    },
  });

  const { toast } = useToast();

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "projects",
  });

  const { mutate: addNewProj } = useMutation({
    mutationKey: ["new-applicant"],
    mutationFn: async (data: z.infer<typeof ProjectInfo>) => {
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

  function onSubmit(data: z.infer<typeof ProjectInfo>) {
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
              Project {index + 1} <sup>[optional]</sup>
            </h2>

            {/* Title Field */}
            <div className="flex flex-row justify-center items-center w-full gap-20 my-4">
              <FormField
                control={form.control}
                name={`projects.${index}.title`} // Field names with index
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-center items-start w-72">
                    <FormLabel className="w-32 font-semibold">
                      Project Title
                    </FormLabel>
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
                name={`projects.${index}.role`}
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-center items-start w-72">
                    <FormLabel className="w-32 font-semibold">Role</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter your role"
                        className={cn(
                          "justify-between bg-white/80 w-full grow",
                        )}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Description Field */}

            <div className="flex flex-row justify-center items-center w-full gap-20 my-4">
              <FormField
                control={form.control}
                name={`projects.${index}.description`}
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

              {/* Outcome Field */}
              <FormField
                control={form.control}
                name={`projects.${index}.outcome`}
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-center items-start w-72">
                    <FormLabel className="w-32 font-semibold">
                      Outcome
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        className={cn(
                          "justify-between bg-white/80 w-full grow",
                        )}
                        placeholder="Enter project outcome"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-row justify-end w-full">
              <Button
                type="button"
                variant="destructive"
                className="my-4"
                onClick={() => remove(index)} // Remove project at index
              >
                Remove Project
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
            className="w-96 my-4 text-md"
            onClick={() =>
              append({ title: "", description: "", outcome: "", role: "" })
            }
          >
            Add New Project
          </Button>

          <Button
            type="submit"
            className={buttonVariants({
              variant: "default",
              className: "bg-blue-700 text-white w-96 my-4 text-md",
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
