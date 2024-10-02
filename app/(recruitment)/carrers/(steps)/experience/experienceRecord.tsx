import { z } from "zod";

const ExpInfo = z.object({
  exp: z.array(
    z.object({
      currentJobTitle: z
        .string()
        .min(2, { message: "Job title should be more than 2 letters" }),
      currentJobCompany: z
        .string()
        .min(1, { message: "Company Name should be more than 1 letter" }),
      currentJobEmploymentDate: z.coerce.date({ message: "Required" }),
      skills: z.array(z.string().min(2)),
      certifications: z.array(z.string().min(2)),
    }),
  ),
});

export { ExpInfo };
