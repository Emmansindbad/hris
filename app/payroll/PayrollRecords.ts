import { z } from "zod";

const PayrollSchema = z.object({
  employeeId: z.string(),
  salary: z.number(),
  hours: z.number(),
  days: z.number(),
  advances: z.number(),
  remaining: z.number(),
  otherDeductions: z.number(),
  overtime: z.number(),
  gosi: z.number(),
  accumulatedCost: z.number(),
  committedEquity: z.number(),
  vestedEquity: z.number(),
  month: z.number(),
  year: z.number(),
});

export { PayrollSchema };
