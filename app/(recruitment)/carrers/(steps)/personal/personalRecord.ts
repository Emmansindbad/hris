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
  employmentTypePref: z.enum(["Any", "Remote", "Onsite"], {
    message: "Required",
  }),
  starWorkTime: z.enum([
    "Any",
    "7:00 AM",
    "8:00 AM",
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
  ]),
  endWorkTime: z.enum([
    "Any",
    "7:00 AM",
    "8:00 AM",
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
    "9:00 PM",
    "10:00 PM",
    "11:00 PM",
  ]),
  linkedIn: z.coerce.string().trim().url({ message: "Invalid URL" }).optional(),
  portfolio: z.coerce
    .string()
    .trim()
    .url({ message: "Invalid URL" })
    .optional(),
});

export { PersonalInfo };
