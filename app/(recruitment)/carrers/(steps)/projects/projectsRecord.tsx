import { z } from "zod";

const ProjectInfo = z.object({
  projects: z.array(
    z.object({
      title: z
        .string()
        .min(2, { message: "Title must be at least 2 characters long" }),
      description: z.string().min(10, {
        message: "Description must be at least 10 characters long",
      }),
      outcome: z
        .string()
        .min(4, { message: "Outcome must be at least 4 characters long" }),
      role: z
        .string()
        .min(2, { message: "Role must be at least 2 characters long" }),
    }),
  ),
});

const ProjectRecords = z.array(ProjectInfo);

export { ProjectInfo, ProjectRecords };
