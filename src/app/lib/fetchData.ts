import z from "zod";
import { FetchResult } from "./../types";

export const fetchData = async <T>(
  api: string,
  schema: z.ZodType<T>,
): Promise<FetchResult<T>> => {
  const res = await fetch(api);

  if (!res.ok) {
    return {
      success: false,
      error: {
        code: "custom",
        message: `HTTP error! status: ${res.status}`,
      },
    };
  }
  const data = await res.json();
  const parsedData = schema.safeParse(data);
  if (!parsedData.success) {
    return { success: false, error: parsedData.error };
  }
  return { success: true, data: parsedData.data };
};
