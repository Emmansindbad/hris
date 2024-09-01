import { z } from "zod";

const PayrollSchema = z.object({
  employeeId: z.string(),
  salary: z.coerce.number(),
  hours: z.coerce.number(),
  days: z.coerce.number(),
  advances: z.coerce.number(),
  remaining: z.coerce.number(),
  otherDeductions: z.coerce.number(),
  overtime: z.coerce.number(),
  gosi: z.coerce.number(),
  accumulatedCost: z.coerce.number(),
  committedEquity: z.coerce.number(),
  vestedEquity: z.coerce.number(),
  month: z.coerce.number(),
  year: z.coerce.number(),
});

const ModifyPayrollSchema = z.object({
  salary: z.coerce.number(),
  hours: z.coerce.number(),
  days: z.coerce.number(),
  advances: z.coerce.number(),
  remaining: z.coerce.number(),
  otherDeductions: z.coerce.number(),
  overtime: z.coerce.number(),
  gosi: z.coerce.number(),
  accumulatedCost: z.coerce.number(),
  committedEquity: z.coerce.number(),
  vestedEquity: z.coerce.number(),
  payrollId: z.string(),
});

export { PayrollSchema, ModifyPayrollSchema };
