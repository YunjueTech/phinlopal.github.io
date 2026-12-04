import { z } from "zod";
import countries from "@/content/countries.json";

export const earlyAccessSchema = z.object({
  name: z.string().trim().min(1),
  email: z.string().email(),
  country: z.string().min(2),
  persona: z.string().optional(),
  interest: z.string().optional(),
  updates: z.boolean().default(false),
});

export const COUNTRIES = countries;
