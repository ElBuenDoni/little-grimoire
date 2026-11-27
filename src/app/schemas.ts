import z from "zod";

export const spellSchema = z.object({
  index: z.string(),
  name: z.string(),
  level: z.number(),
  url: z.string(),
});

export const spellListSchema = z.object({
  results: z.array(spellSchema),
  count: z.number(),
});
