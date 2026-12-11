import { notFound } from "next/navigation";
import { describe, expect, it, vi } from "vitest";
import z from "zod";
import { FETCH_TIMEOUT_MS } from "@/lib/constants";
import { fetchData } from "@/lib/fetchData";

const URL = "https://api.test/spells";
const schema = z.object({ name: z.string() });

const mockFetch = (impl: () => Promise<Response>) =>
  vi.stubGlobal("fetch", vi.fn(impl));

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

describe("fetchData", () => {
  it("returns the parsed data on success", async () => {
    mockFetch(async () => jsonResponse({ name: "Fireball" }));

    const result = await fetchData(URL, schema);

    expect(result).toEqual({ success: true, data: { name: "Fireball" } });
    expect(fetch).toHaveBeenCalledWith(
      URL,
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it("returns a network error when fetch rejects", async () => {
    mockFetch(async () => {
      throw new TypeError("fetch failed");
    });

    const result = await fetchData(URL, schema);

    expect(result).toEqual({
      success: false,
      error: { kind: "network", message: "fetch failed" },
    });
  });

  it("returns a timeout error when the request is aborted by timeout", async () => {
    mockFetch(async () => {
      throw new DOMException("The operation timed out", "TimeoutError");
    });

    const result = await fetchData(URL, schema);

    expect(result).toEqual({
      success: false,
      error: { kind: "timeout", ms: FETCH_TIMEOUT_MS },
    });
  });

  it.each([404, 500, 503])(
    "returns an http error with status %i",
    async (status) => {
      mockFetch(async () => jsonResponse({ error: "nope" }, status));

      const result = await fetchData(URL, schema);

      expect(result).toEqual({
        success: false,
        error: { kind: "http", status },
      });
    },
  );

  it("returns a parse error when the body is not JSON", async () => {
    mockFetch(async () => new Response("<html>oops</html>", { status: 200 }));

    const result = await fetchData(URL, schema);

    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.kind).toBe("parse");
  });

  it("returns a validation error when the JSON does not match the schema", async () => {
    mockFetch(async () => jsonResponse({ name: 42 }));

    const result = await fetchData(URL, schema);

    expect(result.success).toBe(false);
    if (!result.success && result.error.kind === "validation") {
      expect(result.error.issues).toContain("name");
    } else {
      expect.unreachable("expected a validation error");
    }
  });

  it("rethrows Next.js internal signals instead of reporting a network error", async () => {
    let signal: unknown;
    try {
      notFound();
    } catch (e) {
      signal = e;
    }
    mockFetch(async () => {
      throw signal;
    });

    await expect(fetchData(URL, schema)).rejects.toBe(signal);
  });
});
