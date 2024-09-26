import { z } from "zod";
import { ProjectStatus } from "@prisma/client";

const ProjectSchema = z.object({
  name: z.string().min(1, { message: "This is a required field" }),
  startDate: z.date(),
  endDate: z.date().optional(),
  status: z.nativeEnum(ProjectStatus),
  description: z.string(),
});

export { ProjectSchema };
