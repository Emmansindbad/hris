import { z } from "zod";
const formSchema = z.object({
  cv: z.string().url({ message: "Please provide a valid URL" }),
  checkbox: z.boolean({
    message: "You should read the terms of this consent form",
  }),
  question: z.string().min(10, { message: "Please provide a valid answer" }),
});

export default formSchema;
