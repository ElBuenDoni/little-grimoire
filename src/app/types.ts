import z from "zod";
import { spellListSchema, spellSchema } from "./schemas";

export type SpellList = z.infer<typeof spellListSchema>;

export type SpellInfo = z.infer<typeof spellSchema>;

export type FetchResult<T> =
  | { success: true; data: T }
  | {
      success: false;
      error: z.ZodError | { code: "custom"; message: string };
    };
