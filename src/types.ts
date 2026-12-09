import z from "zod";
import {
  spellDetailsSchema,
  spellListSchema,
  spellSchema,
} from "@/lib/schemas";

export type SpellList = z.infer<typeof spellListSchema>;

export type SpellInfo = z.infer<typeof spellSchema>;

export type SpellDetails = z.infer<typeof spellDetailsSchema>;

export type FetchError =
  | { kind: "http"; status: number }
  | { kind: "network"; message: string; error?: unknown }
  | { kind: "validation"; error: z.ZodError };

export type FetchResult<T> =
  | { success: true; data: T }
  | {
      success: false;
      error: FetchError;
    };
