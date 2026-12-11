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
  | { kind: "network"; message: string }
  | { kind: "timeout"; ms: number }
  | { kind: "parse"; message: string }
  | { kind: "validation"; issues: string };

export type FetchResult<T> =
  | { success: true; data: T }
  | {
      success: false;
      error: FetchError;
    };
