import { unstable_rethrow } from "next/navigation";
import z from "zod";
import { FETCH_TIMEOUT_MS } from "@/lib/constants";
import type { FetchResult } from "@/types";

export const fetchData = async <T>(
  api: string,
  schema: z.ZodType<T>,
): Promise<FetchResult<T>> => {
  let res: Response;
  try {
    res = await fetch(api, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  } catch (e) {
    // Let Next.js internal signals (e.g. prerender interruptions) propagate.
    unstable_rethrow(e);
    if (e instanceof DOMException && e.name === "TimeoutError") {
      return {
        success: false,
        error: { kind: "timeout", ms: FETCH_TIMEOUT_MS },
      };
    }
    return {
      success: false,
      error: {
        kind: "network",
        message: e instanceof Error ? e.message : "Failed to fetch data",
      },
    };
  }

  if (!res.ok) {
    return {
      success: false,
      error: { kind: "http", status: res.status },
    };
  }

  let data: unknown;
  try {
    data = await res.json();
  } catch (e) {
    return {
      success: false,
      error: {
        kind: "parse",
        message: e instanceof Error ? e.message : "Response is not valid JSON",
      },
    };
  }

  const parsedData = schema.safeParse(data);
  if (!parsedData.success) {
    return {
      success: false,
      error: { kind: "validation", issues: z.prettifyError(parsedData.error) },
    };
  }
  return { success: true, data: parsedData.data };
};
