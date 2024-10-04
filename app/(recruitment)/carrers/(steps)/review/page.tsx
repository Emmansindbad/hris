"use client";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { ApplicationType, Department } from "@prisma/client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Dropzone, { FileRejection } from "react-dropzone";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useForm } from "react-hook-form";
import formSchema from "./reviewSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/components/ui/use-toast";
import { useState } from "react";
import { useUploadThing } from "@/lib/uploadthing";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Loader2,
  MousePointerSquareDashed,
  File as FileIcon,
  CalendarIcon,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";

interface PageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
}

const DEMO_ACHIEVEMENTS = {
  achievements: [
    {
      id: "1",
      title: "First Achievement",
      description: "This is the first achievement",
      date: new Date(),
    },
    {
      id: "2",
      title: "Second Achievement",
      description: "This is the second achievement",
      date: new Date(),
    },
  ],
};

const DEMO_EXP = {
  exp: [
    {
      id: "1",
      currentJobTitle: "Software Engineer",
      currentJobCompany: "Google",
      currentJobEmploymentDate: new Date(),
      skills: ["React", "Node", "Express"],
      certifications: ["AWS", "GCP"],
    },
    {
      id: "2",
      currentJobTitle: "Software Engineer",
      currentJobCompany: "Facebook",
      currentJobEmploymentDate: new Date(),
      skills: ["React Native", "Kafka", "Python"],
      certifications: ["AWS", "ElasticSearch", "Docker"],
    },
  ],
};

const DEMO_PROJECTS = {
  projects: [
    {
      id: "1",
      title: "Project 1",
      description: "Description 1",
      outcome: "Outcome 1",
      role: "Role 1",
    },
    {
      id: "2",
      title: "Project 2",
      description: "Description 2",
      outcome: "Outcome 2",
      role: "Role 2",
    },
  ],
};
const JOBS = [
  {
    id: "1",
    title: "Software Engineer",
    department: Department.Development,
    type: [
      ApplicationType.fulltime,
      ApplicationType.parttime,
    ] as ApplicationType[],
    otherInfo:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis architecto quo exercitationem earum necessitatibus dolorum dolorem, eveniet maxime ex velit ipsum repudiandae molestiae iusto impedit consequatur magnam vel fugiat ducimus.",
    createdAt: new Date(),
    description:
      "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
    about:
      "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
  },
  {
    id: "2",
    title: "AI Engineer",
    department: Department.Marketing,
    type: [
      ApplicationType.fulltime,
      ApplicationType.parttime,
    ] as ApplicationType[],
    otherInfo:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis architecto quo exercitationem earum necessitatibus dolorum dolorem, eveniet maxime ex velit ipsum repudiandae molestiae iusto impedit consequatur magnam vel fugiat ducimus.",
    createdAt: new Date(),
    description:
      "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
    about:
      "We are looking for a software engineer to join our team. You will be responsible for building and maintaining our web applications. You will also be responsible for writing clean, maintainable code and ensuring that your code is well tested.",
  },
];

const Page = ({ searchParams }: PageProps) => {
  const { record, job } = searchParams;
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const { toast } = useToast();
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const { startUpload, isUploading } = useUploadThing("fileUploader", {
    onClientUploadComplete: ([data]) => {
      form.setValue("cv", data.url);
    },
    onUploadProgress(p) {
      setUploadProgress(p);
    },
  });

  const [isDragOver, setIsDragOver] = useState<boolean>(false);

  const onDropRejected = (rejectedFiles: FileRejection[]) => {
    const [file] = rejectedFiles;
    setIsDragOver(false);
    toast({
      title: `${file.file.type} هذه الصيغة غير مدعومة`,
      description: "الرجاء اختيار صورة بصيغة PNG, JPG, JPEG",
      variant: "destructive",
    });
  };

  const onDropAccepted = async (acceptedFiles: File[]) => {
    startUpload(acceptedFiles);
    // convert the image to QR and upload it
    setIsDragOver(false);
  };

  const { mutate: addCV } = useMutation({
    mutationKey: ["uploadcv"],
    mutationFn: async (data: z.infer<typeof formSchema>) => {},
    onSuccess: async () => {
      toast({
        title: "",
        description: `File uploaded successfully`,
        className: "bg-green-500",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "An error occurred while uploading the file",
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    addCV(data);
  }

  if (
    !record ||
    typeof record !== "string" ||
    !job ||
    typeof job !== "string"
  ) {
    return notFound();
  }

  return (
    <div className="flex flex-col gap-2 my-8">
      <div className="flex flex-col justify-center items-center w-full gap-4">
        <h2 className="text-2xl self-start">
          Applying For {JOBS.find((j) => j.id === job)?.title}
        </h2>
        {/*
            <p className="text-md">{JOBS.find((j) => j.id === job)?.about}</p>
            */}
      </div>
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger className="bg-white px-8 rounded-lg">
            Personal Inforamtion
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-3 justify-center items-center w-full gap-12 my-4">
              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">Full Name</Label>
                <Input
                  readOnly
                  value={"John Doe"}
                  className={cn(
                    "justify-between bg-white/80 w-full grow p-1 px-2 text-sm rounded-lg shadow-sm",
                  )}
                />
              </div>
              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">Gender</Label>
                <Input
                  readOnly
                  className={cn("justify-between bg-white/80 w-full grow")}
                  value={"Male"}
                />
              </div>

              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">Email</Label>
                <Input
                  readOnly
                  value={"xx@test.com"}
                  className={cn("justify-between bg-white/80 w-full grow")}
                />
              </div>
              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">Phone Number</Label>
                <Input
                  readOnly
                  value={"0540000000"}
                  className={cn("justify-between bg-white/80 w-full grow")}
                />
              </div>

              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">Country</Label>
                <Input
                  readOnly
                  value={"Saudi Arabia"}
                  className={cn("justify-between bg-white/80 w-full grow")}
                />
              </div>
              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">City</Label>
                <Input
                  readOnly
                  value={"Qatif"}
                  className={cn("justify-between bg-white/80 w-full grow")}
                />
              </div>
              <div className="flex flex-col items-start justify-center w-72">
                <Label className="w-48 my-1 font-semibold">
                  Employment Prefernces
                </Label>
                <Button
                  variant="outline"
                  role="combobox"
                  className={cn("w-full justify-between font-normal")}
                >
                  Remote, 7 AM - 6 PM
                </Button>
              </div>

              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">LinkedIn</Label>
                <Input
                  readOnly
                  value={"https://linkedin/.."}
                  className={cn("justify-between bg-white/80 w-full grow")}
                />
              </div>
              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">Portfolio</Label>
                <Input
                  readOnly
                  value={"https://github.com"}
                  className={cn("justify-between bg-white/80 w-full grow")}
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger className="bg-white px-8 rounded-lg">
            Education
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-3 justify-center items-center w-full gap-12 my-4">
              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">Institution</Label>
                <Input
                  readOnly
                  value={"KFUPM"}
                  className={cn("justify-between bg-white/80 w-full grow")}
                />
              </div>
              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">Major</Label>
                <Input
                  readOnly
                  value={"Software Engineering"}
                  className={cn("justify-between bg-white/80 w-full grow")}
                />
              </div>
              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">Degree</Label>
                <Input
                  readOnly
                  value={"Bachelor"}
                  className={cn("justify-between bg-white/80 w-full grow")}
                />
              </div>
              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">
                  Graduation Date
                </Label>
                <Input
                  readOnly
                  value={new Date().toDateString()}
                  className={cn("justify-between bg-white/80 w-full grow")}
                />
              </div>
              <div className="flex flex-col justify-center items-start w-72">
                <Label className="w-32 my-1 font-semibold">GPA</Label>
                <Input
                  readOnly
                  value={"3.2 / 4"}
                  className={cn("justify-between bg-white/80 w-full grow")}
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger className="bg-white px-8 rounded-lg">
            Experience
          </AccordionTrigger>
          <AccordionContent>
            {DEMO_EXP.exp.map((field, index) => (
              <div key={field.id} className="w-full">
                <h2 className="font-semibold text-2xl my-4">
                  Experience {index + 1}
                </h2>
                <div className="grid grid-cols-3 justify-center items-center w-full gap-12 my-8">
                  <div className="flex flex-col items-start justify-center w-72">
                    <Label className="w-32 my-1 font-semibold">
                      Current Job Title
                    </Label>
                    <Input
                      placeholder="Software Engineer"
                      readOnly
                      value={field.currentJobTitle}
                      className={cn("justify-between bg-white/80 w-full grow")}
                    />
                  </div>
                  <div className="flex flex-col items-start justify-center w-72">
                    <Label className="w-32 my-1 font-semibold">
                      Company Name
                    </Label>
                    <Input
                      placeholder="Aramco"
                      readOnly
                      value={field.currentJobCompany}
                      className={cn("justify-between bg-white/80 w-full grow")}
                    />
                  </div>
                  <div className="flex flex-col items-start justify-center w-72">
                    <Label className="w-32 my-1 font-semibold">
                      Employment Date
                    </Label>
                    <Button
                      variant={"outline"}
                      className={cn("w-full justify-between font-normal", {
                        "text-muted-foreground":
                          !field.currentJobEmploymentDate,
                      })}
                    >
                      {field.currentJobEmploymentDate ? (
                        format(field.currentJobEmploymentDate, "PPP")
                      ) : (
                        <span>No Date Picked</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </div>
                  <div className="flex flex-col items-start justify-center w-72">
                    <Label className="w-32 my-1 font-semibold">Skills</Label>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "w-full justify-between font-normal h-auto hover:bg-white",
                        {
                          "text-muted-foreground": field.skills.length <= 0,
                        },
                      )}
                    >
                      <div className="flex flex-row flex-wrap h-auto gap-2 w-full z-20">
                        {field.skills?.length > 0
                          ? field.skills?.map((skill) => (
                              <Badge
                                className="bg-blue-700 flex gap-2 hover:bg-blue-800/90"
                                key={skill}
                              >
                                {skill}
                              </Badge>
                            ))
                          : "Select Skills"}
                      </div>
                    </Button>
                  </div>
                  <div className="flex flex-col items-start justify-center w-72">
                    <Label className="w-full my-1 font-semibold">
                      Certifications
                    </Label>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "w-full justify-between font-normal h-auto hover:bg-white",
                        {
                          "text-muted-foreground":
                            field.certifications.length <= 0 ||
                            !field.certifications,
                        },
                      )}
                    >
                      <div className="flex flex-row flex-wrap h-auto gap-2 w-full z-20">
                        {field.certifications?.length > 0
                          ? field.certifications?.map((cert) => (
                              <Badge
                                className="bg-blue-700 flex gap-2 hover:bg-blue-800/90"
                                key={cert}
                              >
                                {cert}
                              </Badge>
                            ))
                          : "No Certifications"}
                      </div>
                    </Button>
                  </div>
                </div>
                {DEMO_EXP.exp.length - 1 !== index && <hr className="my-4" />}
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger className="bg-white px-8 rounded-lg">
            Projects
          </AccordionTrigger>
          <AccordionContent>
            {DEMO_PROJECTS.projects.map((field, index) => (
              <div key={field.id} className="w-full">
                <h2 className="font-semibold text-2xl my-4">
                  Project {index + 1}
                </h2>

                {/* Title Field */}
                <div className="flex flex-row justify-center items-center w-full gap-20 my-4">
                  <div className="flex flex-col justify-center items-start w-72">
                    <Label className="w-32 my-1 font-semibold">
                      Project Title
                    </Label>
                    <Input
                      className={cn("justify-between bg-white/80 w-full grow")}
                      readOnly
                      value={field.title}
                      placeholder="Enter project title"
                    />
                  </div>
                  <div className="flex flex-col justify-center items-start w-72">
                    <Label className="w-32 font-semibold">Role</Label>
                    <Input
                      placeholder="Enter your role"
                      readOnly
                      value={field.role}
                      className={cn("justify-between bg-white/80 w-full grow")}
                    />
                  </div>
                </div>

                {/* Description Field */}

                <div className="flex flex-row justify-center items-center w-full gap-20 my-4">
                  <div className="flex flex-col justify-center items-start w-72">
                    <Label className="w-32 my-1 font-semibold">
                      Description
                    </Label>
                    <Textarea
                      value={field.description}
                      readOnly
                      className={cn("justify-between bg-white/80 w-full grow")}
                      placeholder="Enter project description"
                    />
                  </div>

                  {/* Outcome Field */}
                  <div className="flex flex-col justify-center items-start w-72">
                    <Label className="w-32 my-1 font-semibold">Outcome</Label>
                    <Textarea
                      {...field}
                      className={cn("justify-between bg-white/80 w-full grow")}
                      placeholder="Enter project outcome"
                    />
                  </div>
                </div>
                {DEMO_PROJECTS.projects.length - 1 !== index && (
                  <hr className="my-4" />
                )}
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-5">
          <AccordionTrigger className="bg-white px-8 rounded-lg">
            Achievements
          </AccordionTrigger>
          <AccordionContent>
            {DEMO_ACHIEVEMENTS.achievements.map((field, index) => (
              <div key={field.id} className="w-full">
                <h2 className="font-semibold text-2xl my-4">
                  Achievement {index + 1}
                </h2>

                {/* Title Field */}
                <div className="grid grid-cols-3 justify-center items-center w-full gap-12 my-8">
                  <div className="flex flex-col justify-center items-start w-72">
                    <Label className="w-32 my-1 font-semibold">Title</Label>
                    <Input
                      className={cn("justify-between bg-white/80 w-full grow")}
                      readOnly
                      value={field.title}
                      placeholder="Enter project title"
                    />
                  </div>

                  <div className="flex flex-col justify-center items-start w-72">
                    <Label className="w-32 my-1 font-semibold">Date</Label>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-[280px] justify-start text-left font-normal",
                        !field.date && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {field.date ? (
                        format(field.date, "PPP")
                      ) : (
                        <span>No Date Picked</span>
                      )}
                    </Button>
                  </div>
                  <div className="flex flex-col justify-center items-start w-72">
                    <Label className="w-32 my-1 font-semibold">
                      Description
                    </Label>
                    <Textarea
                      readOnly
                      value={field.description}
                      className={cn("justify-between bg-white/80 w-full grow")}
                      placeholder="Enter project description"
                    />
                  </div>
                </div>
                {DEMO_ACHIEVEMENTS.achievements.length - 1 !== index && (
                  <hr className="my-4" />
                )}
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col justify-center items-start"
        >
          <div className="flex flex-row flex-wrap h-auto gap-2 w-full z-20 my-5 justify-between items-center">
            <FormField
              control={form.control}
              name="cv"
              render={({ field }) => (
                <FormItem className="flex flex-col justify-start items-center w-96">
                  <FormLabel className="w-48">
                    CV <sup className="text-red-500">*</sup> & Cover Letter{" "}
                    <sup className="">[optional]</sup>
                  </FormLabel>
                  <FormControl>
                    <Dropzone
                      onDropRejected={onDropRejected}
                      onDropAccepted={onDropAccepted}
                      accept={{
                        "application/pdf": [".pdf"],
                      }}
                      onDragEnter={() => setIsDragOver(true)}
                      onDragLeave={() => setIsDragOver(false)}
                    >
                      {({ getRootProps, getInputProps }) => (
                        <div
                          className="h-full w-full flex-1 flex flex-col items-center justify-center"
                          {...getRootProps()}
                        >
                          <input {...getInputProps()} />
                          {isDragOver ? (
                            <MousePointerSquareDashed className="h-6 w-6 text-zinc-500 mb-2" />
                          ) : isUploading ? (
                            <Loader2 className="animate-spin h-6 w-6 text-zinc-500 mb-2" />
                          ) : (
                            <FileIcon className="h-6 w-6 text-zinc-500 mb-2" />
                          )}
                          <div className="flex flex-col justify-center mb-2 text-sm text-zinc-700">
                            {isUploading ? (
                              <div className="flex flex-col items-center">
                                <p>Uploading...</p>
                                <Progress
                                  value={uploadProgress}
                                  className="mt-2 w-40 h-2 bg-gray-300"
                                />
                              </div>
                            ) : isDragOver ? (
                              <p>
                                <span className="font-semibold">Drop file</span>{" "}
                                to upload
                              </p>
                            ) : null}
                          </div>
                          <p className="text-xs text-zinc-500 text-center w-48">
                            Upload PDF Files, CV is required
                          </p>
                        </div>
                      )}
                    </Dropzone>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="question"
              render={({ field }) => (
                <FormItem className="flex flex-col justify-center items-start w-96 grow">
                  <FormLabel className="w-full">
                    Where do you see yourself after 5 years from now?
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      className={cn("justify-between bg-white/80 w-full grow")}
                      placeholder="Enter your answer"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="checkbox"
            render={({ field }) => (
              <FormItem className="">
                <FormControl>
                  <div className="flex flex-col my-5 gap-4">
                    <p className="text-md font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      I hereby consent to the collection and processing of my
                      personal data as described in the Sindbad.Tech Careers
                      Page{" "}
                      <Link
                        href="https://sindbad.tech/privacy"
                        className="underline text-blue-600"
                      >
                        Privacy Policy
                      </Link>
                      .  
                    </p>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="terms" onChange={field.onChange} />
                      <FormLabel
                        htmlFor="terms"
                        className="text-md font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I have read and understood the terms of this consent
                        form. 
                      </FormLabel>
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            className={cn(
              "bg-blue-700/80 hover:bg-blue-800/80 text-white rounded-md w-64 text-md self-end",
              form.formState.isSubmitting && "cursor-not-allowed",
              form.formState.isSubmitting && "bg-zinc-500",
            )}
          >
            {form.formState.isSubmitting ? "Submitting..." : "Submit"}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default Page;
