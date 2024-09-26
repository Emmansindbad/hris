import { Gender } from "@prisma/client";
import { z } from "zod";

const PersonalInfo = z.object({
  fullName: z
    .string()
    .min(2, { message: "Name must be at least 2 characters long" })
    .regex(/^[a-zA-Z\s]*$/, { message: "Name must contain only alphabets" }),
  gender: z.nativeEnum(Gender, {
    message: "Required",
  }),
  email: z.string().email(),
  phoneNumber: z
    .string()
    .min(10, { message: "Phone number must be at least 10 characters long" })
    .regex(/^\+?[0-9]+$/, {
      message: "Phone number must contain only numbers",
    }),
  country: z
    .string()
    .min(2, { message: "Select a valid value from the dropdown menu" }),
  city: z
    .string()
    .min(2, { message: "City name must be at least 2 characters long" }),
  linkedIn: z.string().url().optional(),
  portfolio: z.string().url().optional(),
});

export { PersonalInfo };
