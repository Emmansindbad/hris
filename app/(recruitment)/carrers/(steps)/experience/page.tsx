"use client";
import { useToast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { notFound, useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { format } from "date-fns";
import { CalendarIcon, Plus, X } from "lucide-react";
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
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import { ExpInfo } from "./experienceRecord";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

const SKILLS = [
  "React",
  "Node.js",
  "TypeScript",
  "JavaScript",
  "Python",
  "Java",
  "C++",
  "C#",
  "Ruby",
  "Go",
  "Rust",
  "Swift",
  "Kotlin",
  "PHP",
  "SQL",
  "NoSQL",
  "MongoDB",
  "PostgreSQL",
  "DynamoDB",
  "Firebase",
  "AWS",
  "GCP",
  "Azure",
  "Docker",
  "Kubernetes",
  "Jenkins",
  "Git",
  "CI/CD",
  "Agile",
  "Scrum",
  "Kanban",
  "TDD",
  "BDD",
  "DDD",
  "Microservices",
  "REST",
  "GraphQL",
  "WebSockets",
  "WebRTC",
  "OAuth",
  "JWT",
  "SAML",
  "OpenID",
  "OAuth2",
  "JWT2",
  "SAML2",
  "OpenID2",
  "OAuth3",
  "JWT3",
  "SAML3",
  "OpenID3",
  "OAuth4",
  "JWT4",
  "SAML4",
  "OpenID4",
  "OAuth5",
  "JWT5",
  "SAML5",
  "OpenID5",
  "OAuth6",
  "JWT6",
  "SAML6",
  "OpenID6",
  "OAuth7",
  "JWT7",
  "SAML7",
  "OpenID7",
  "OAuth8",
  "JWT8",
  "SAML8",
  "OpenID8",
  "OAuth9",
  "JWT9",
  "SAML9",
  "OpenID9",
  "OAuth10",
  "JWT10",
  "SAML10",
  "OpenID10",
  "OAuth11",
  "JWT11",
  "SAML11",
  "OpenID11",
  "OAuth12",
  "JWT12",
  "SAML12",
  "OpenID12",
  "OAuth13",
  "JWT13",
  "SAML13",
  "OpenID13",
  "OAuth14",
  "JWT14",
  "SAML14",
  "OpenID14",
  "OAuth15",
  "JWT15",
  "SAML15",
];

const CERTIFICATIONS = [
  "AWS Certified Solutions Architect",
  "AWS Certified Developer",
  "AWS Certified SysOps Administrator",
  "AWS Certified DevOps Engineer",
  "AWS Certified Cloud Practitioner",
  "AWS Certified Advanced Networking",
  "AWS Certified Security",
  "AWS Certified Machine Learning",
  "AWS Certified Data Analytics",
  "AWS Certified Database",
  "AWS Certified Blockchain",
  "AWS Certified IoT",
  "AWS Certified Alexa Skill Builder",
];

interface PageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
}

const Page = ({ searchParams }: PageProps) => {
  const { job, record } = searchParams;
  const router = useRouter();

  if (
    !job ||
    typeof job !== "string" ||
    !record ||
    typeof record !== "string"
  ) {
    return notFound();
  }
  const [skillValue, setSkillValue] = useState("");
  const [certification, setCertification] = useState("");
  const form = useForm<z.infer<typeof ExpInfo>>({
    resolver: zodResolver(ExpInfo),
    defaultValues: {
      exp: [
        {
          currentJobTitle: "",
          currentJobCompany: "",
          currentJobEmploymentDate: new Date(),
          skills: [],
          certifications: [],
        },
      ],
    },
  });

  const { toast } = useToast();

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "exp",
  });

  const { mutate: addNewExp } = useMutation({
    mutationKey: ["new-applicant"],
    mutationFn: async (data: z.infer<typeof ExpInfo>) => {
      return { id: 1 };
    },
    // addRecord({ record: data }),
    onSuccess: async ({ id }) => {
      form.reset();
      router.push(`/carrers/education?job=${job}&record=${id}`);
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

  function onSubmit(data: z.infer<typeof ExpInfo>) {
    addNewExp(data);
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
            <div className="grid grid-cols-3 justify-center items-center w-full gap-12 my-8">
              <FormField
                control={form.control}
                name={`exp.${index}.currentJobTitle`}
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-center items-start w-72">
                    <FormLabel className="w-32 font-semibold">
                      Current Job Title
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Software Engineer"
                        {...field}
                        className={cn(
                          "justify-between bg-white/80 w-full grow",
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
                name={`exp.${index}.currentJobCompany`}
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-center items-start w-72">
                    <FormLabel className="w-32 font-semibold">
                      Company Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Aramco"
                        {...field}
                        className={cn(
                          "justify-between bg-white/80 w-full grow",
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
                name={`exp.${index}.currentJobEmploymentDate`}
                render={({ field }) => (
                  <FormItem className="flex flex-col items-start justify-center w-72">
                    <FormLabel className="w-32 font-semibold">
                      Employment Date
                    </FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full justify-between font-normal",
                              {
                                "text-muted-foreground": !field.value,
                              },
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
                      <PopoverContent className="w-auto p-0" align="start">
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
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`exp.${index}.skills`}
                render={({ field }) => (
                  <FormItem className="flex flex-col items-start justify-center w-72">
                    <FormLabel className="w-32 font-semibold">Skills</FormLabel>
                    <FormControl>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            role="combobox"
                            className={cn(
                              "w-full justify-between font-normal h-auto hover:bg-white",
                              {
                                "text-muted-foreground":
                                  field.value.length <= 0,
                              },
                            )}
                          >
                            <div className="flex flex-row flex-wrap h-auto gap-2 w-full z-20">
                              {field.value?.length > 0
                                ? field.value?.map((skill) => (
                                    <Badge
                                      className="bg-blue-700 flex gap-2 hover:bg-blue-800/90"
                                      key={skill}
                                    >
                                      {skill}
                                      <X
                                        size={12}
                                        onClick={() => {
                                          field.onChange(
                                            field.value?.filter(
                                              (val) => val !== skill,
                                            ),
                                          );
                                        }}
                                      />
                                    </Badge>
                                  ))
                                : "Select Skills"}
                            </div>
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-[300px] p-0">
                          <Command>
                            <div className="flex flex-col gap-2">
                              <CommandInput
                                placeholder="Type a skill or search"
                                onValueChange={(value) => setSkillValue(value)}
                                value={skillValue}
                                onKeyUp={(e) => {
                                  if (e.key === "Enter" && skillValue) {
                                    const val = skillValue;
                                    setSkillValue("");
                                    if (!SKILLS.includes(val)) {
                                      if (!field.value) {
                                        field.onChange([val]);
                                        return;
                                      } else if (field.value?.includes(val)) {
                                        toast({
                                          title: "Warning",
                                          description: "Skill already exists",
                                          className: "bg-yellow-500",
                                          duration: 2500,
                                        });
                                      } else {
                                        field.onChange([val, ...field.value]);
                                      }
                                    }
                                  }
                                }}
                              />
                            </div>
                            <CommandList className="max-h-[200px] px-2">
                              <CommandEmpty>
                                <div className="flex flex-row grow gap-2 flex-wrap">
                                  <div className="flex flex-row gap-2 justify-center items-center">
                                    <Plus size={20} /> Add {skillValue}
                                  </div>
                                </div>
                              </CommandEmpty>
                              <CommandGroup>
                                {SKILLS.map((skill) => (
                                  <CommandItem
                                    key={skill}
                                    onSelect={() => {
                                      console.log("Clicked");
                                      if (field.value?.includes(skill)) {
                                        field.onChange(
                                          field.value?.filter(
                                            (val) => val !== skill,
                                          ),
                                        );
                                        return;
                                      }
                                      if (!field.value) {
                                        field.onChange([skill]);
                                        return;
                                      } else {
                                        field.onChange([skill, ...field.value]);
                                      }
                                    }}
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        field.value?.includes(skill)
                                          ? "opacity-100"
                                          : "opacity-0",
                                      )}
                                    />
                                    {skill}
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
                name={`exp.${index}.certifications`}
                render={({ field }) => (
                  <FormItem className="flex flex-col items-start justify-center w-72">
                    <FormLabel className="w-full font-semibold">
                      Certifications <sup>[optional]</sup>
                    </FormLabel>
                    <FormControl>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            role="combobox"
                            className={cn(
                              "w-full justify-between font-normal h-auto hover:bg-white",
                              {
                                "text-muted-foreground":
                                  field.value.length <= 0 || !field.value,
                              },
                            )}
                          >
                            <div className="flex flex-row flex-wrap h-auto gap-2 w-full z-20">
                              {field.value?.length > 0
                                ? field.value?.map((cert) => (
                                    <Badge
                                      className="bg-blue-700 flex gap-2 hover:bg-blue-800/90"
                                      key={cert}
                                    >
                                      {cert}
                                      <X
                                        size={12}
                                        onClick={() => {
                                          field.onChange(
                                            field.value?.filter(
                                              (val) => val !== cert,
                                            ),
                                          );
                                        }}
                                      />
                                    </Badge>
                                  ))
                                : "Select Certifications"}
                            </div>
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-[300px] p-0">
                          <Command>
                            <div className="flex flex-col gap-2">
                              <CommandInput
                                placeholder="Type a skill or search"
                                onValueChange={(value) =>
                                  setCertification(value)
                                }
                                value={certification}
                                onKeyUp={(e) => {
                                  if (e.key === "Enter" && certification) {
                                    const val = certification;
                                    setCertification("");
                                    if (!field.value) {
                                      field.onChange([val]);
                                      return;
                                    } else if (field.value?.includes(val)) {
                                      toast({
                                        title: "Warning",
                                        description:
                                          "Certification already exists",
                                        className: "bg-yellow-500",
                                        duration: 2500,
                                      });
                                      return;
                                    } else {
                                      field.onChange([val, ...field.value]);
                                    }
                                  }
                                }}
                              />
                            </div>
                            <CommandList className="max-h-[200px] px-2">
                              <CommandEmpty>
                                <div className="flex flex-row grow gap-2 flex-wrap">
                                  <div className="flex flex-row gap-2 justify-center items-center">
                                    <Plus size={20} /> Add {certification}
                                  </div>
                                </div>
                              </CommandEmpty>
                              <CommandGroup>
                                {CERTIFICATIONS.map((skill) => (
                                  <CommandItem
                                    key={skill}
                                    onSelect={() => {
                                      console.log("Clicked");
                                      if (field.value?.includes(skill)) {
                                        field.onChange(
                                          field.value?.filter(
                                            (val) => val !== skill,
                                          ),
                                        );
                                        return;
                                      }
                                      if (!field.value) {
                                        field.onChange([skill]);
                                        return;
                                      } else {
                                        field.onChange([skill, ...field.value]);
                                      }
                                    }}
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        field.value?.includes(skill)
                                          ? "opacity-100"
                                          : "opacity-0",
                                      )}
                                    />
                                    {skill}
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

            <div className="flex flex-row justify-end w-full">
              <Button
                type="button"
                variant="destructive"
                className="my-4"
                onClick={() => remove(index)} // Remove project at index
              >
                Remove Experience
              </Button>
            </div>
            <hr className="my-4" />
          </div>
        ))}
        <div className="flex flex-row items-center justify-end w-full gap-8">
          <Button
            type="button"
            variant="outline"
            className="w-96 my-4 text-md"
            onClick={() =>
              append({
                currentJobTitle: "",
                currentJobCompany: "",
                currentJobEmploymentDate: new Date(),
                skills: [],
                certifications: [],
              })
            }
          >
            Add New Experience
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

// <Popover>
//   <PopoverTrigger asChild>
//     <Button
//       variant="outline"
//       role="combobox"
//       className={cn("w-full justify-between font-normal", {
//         "text-muted-foreground": !field.value?.length,
//         "justify-start items-start h-auto flex flex-wrap":
//           field.value?.length,
//       })}
//     >
//       <div className="flex flex-row grow gap-2 flex-wrap">
//         {field.value?.length > 0
//           ? field.value?.map((skill) => (
//               <Badge
//                 className="bg-blue-700 flex gap-2 hover:bg-blue-700"
//                 key={skill}
//               >
//                 {skill}
//                 <X
//                   size={12}
//                   onClick={() => {
//                     field.onChange(
//                       field.value?.filter(
//                         (val) => val !== skill,
//                       ),
//                     );
//                   }}
//                 />
//               </Badge>
//             ))
//           : "Select Skills"}
//       </div>
//     </Button>
//   </PopoverTrigger>
//   <PopoverContent className="w-[300px] p-0">
//     <Input
//       placeholder="Add Your Skills"
//       className={cn(
//         "justify-between text-black bg-white/80 w-full grow",
//       )}
//       onKeyUp={(e) => {
//         const badge = e.currentTarget.value;
//         if (e.key === "Enter" && badge) {
//           e.currentTarget.value = "";
//           if (field.value?.includes(badge)) {
//             toast({
//               title: "Warning",
//               description: "Skill already exists",
//               className: "bg-yellow-500",
//               duration: 2500,
//             });
//             return;
//           }
//           if (!field.value) {
//             field.onChange([badge]);
//             return;
//           } else {
//             field.onChange([badge, ...field.value]);
//           }
//         }
//       }}
//     />
//   </PopoverContent>
// </Popover>

export default Page;
