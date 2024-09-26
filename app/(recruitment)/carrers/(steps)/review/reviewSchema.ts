import { z } from "zod";
const formSchema = z.object({
  cv: z.string().url({ message: "Please provide a valid URL" }),
  checkbox: z.boolean({
    message: "You should read the terms of this consent form",
  }),
});

export default formSchema;
