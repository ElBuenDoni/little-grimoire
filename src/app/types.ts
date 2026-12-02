import z from "zod";
import { spellDetailsSchema, spellListSchema, spellSchema } from "./schemas";

export type SpellList = z.infer<typeof spellListSchema>;

export type SpellInfo = z.infer<typeof spellSchema>;

export type SpellDetails = z.infer<typeof spellDetailsSchema>;

export type FetchResult<T> =
  | { success: true; data: T }
  | {
      success: false;
      error: z.ZodError | { code: "custom"; message: string };
    };
