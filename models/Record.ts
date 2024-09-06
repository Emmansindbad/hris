import { z } from "zod";
import { Activity } from "@prisma/client";

const RecordSchema = z.object({
  project: z.string(),
  activity: z.nativeEnum(Activity),
  details: z
    .string()
    .min(1, { message: "This is a required field" })
    .max(100, { message: "This is a required field" }),

  hours: z.string().min(1, { message: "This is a required field" }),
  minutes: z.string().min(1, { message: "This is a required field" }),
  // hours: z.preprocess(
  //   (a) => parseInt(z.string().parse(a), 10),
  //   z.number().min(1, { message: "This is a required field" })
  // ),
  // minutes: z.preprocess(
  //   (a) => parseInt(z.string().parse(a), 10),
  //   z.number().min(1, { message: "This is a required field" })
  // ),
  employeeId: z.string(),
  date: z.date(),
});

const AppliedRecord = z.object({
  project: z.string(),
  activity: z.nativeEnum(Activity),
  details: z
    .string()
    .min(1, { message: "This is a required field" })
    .max(100, { message: "This is a required field" }),

  hours: z.string().min(1, { message: "This is a required field" }),
  minutes: z.string().min(1, { message: "This is a required field" }),
  id: z.string(),
  employeeId: z.string(),
  date: z.date(),
});

export { RecordSchema, AppliedRecord };
