import { z } from "zod";

export const eventSchema = z.object({
  title: z.string().trim().min(1).max(160),
  description: z.string().max(5000).nullable().optional(),
  starts_at: z.string().datetime({ offset: true }),
  ends_at: z.string().datetime({ offset: true }),
  all_day: z.boolean().default(false),
  category_id: z.string().uuid().nullable().optional(),
  location: z.string().max(240).nullable().optional(),
  visibility: z.enum(["company", "private", "participants"]).default("company"),
}).refine((value) => new Date(value.ends_at) > new Date(value.starts_at), { message: "End time must be after start time.", path: ["ends_at"] });

export type EventInput = z.infer<typeof eventSchema>;
