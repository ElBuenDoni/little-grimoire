import z from "zod";
import type { FetchResult } from "@/types";

export const fetchData = async <T>(
  api: string,
  schema: z.ZodType<T>,
): Promise<FetchResult<T>> => {
  let res: Response;
  try {
    res = await fetch(api);
  } catch (e) {
    return {
      success: false,
      error: {
        kind: "network",
        message: e instanceof Error ? e.message : "Failed to fetch data",
        error: e,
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
        kind: "network",
        message: e instanceof Error ? e.message : "It's not a valid JSON",
        error: e,
      },
    };
  }

  const parsedData = schema.safeParse(data);
  if (!parsedData.success) {
    return {
      success: false,
      error: { kind: "validation", error: parsedData.error },
    };
  }
  return { success: true, data: parsedData.data };
};
