import { z } from "zod";
import { Degree } from "@prisma/client";

const EduInfo = z.object({
  degree: z.nativeEnum(Degree, { message: "Required" }),
  institution: z
    .string()
    .min(2, { message: "Institution name must be at least 2 characters long" }),
  major: z
    .string()
    .min(2, { message: "Major must be at least 2 characters long" }),
  graduationDate: z.coerce.date(),
  gpa: z.coerce.number().min(0).max(100).optional(),
  outOf: z.number().min(0),
});

export { EduInfo };
