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

export const spellDetailsSchema = z.object({
  name: z.string(),
  level: z.number(),
  desc: z.array(z.string()),
  range: z.string(),
  ritual: z.boolean(),
  duration: z.string(),
  concentration: z.boolean(),
  casting_time: z.string(),
  school: z.object({
    name: z.string(),
  }),
});
