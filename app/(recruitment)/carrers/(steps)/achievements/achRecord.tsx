import { z } from "zod";

const AchievementsInfo = z.object({
  achievements: z.array(
    z.object({
      title: z
        .string()
        .min(2, { message: "Title must be at least 2 characters long" }),
      description: z.string().min(10, {
        message: "Description must be at least 10 characters long",
      }),
      date: z.coerce.date({ message: "Required" }),
    }),
  ),
});

export { AchievementsInfo };
