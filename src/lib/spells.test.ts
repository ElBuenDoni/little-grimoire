import { beforeEach, describe, expect, it, vi } from "vitest";
import { fetchData } from "@/lib/fetchData";
import { getSpell, getSpells } from "@/lib/spells";
import type { FetchResult } from "@/types";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));
vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));
vi.mock("@/lib/fetchData", () => ({ fetchData: vi.fn() }));

const mockResult = (result: FetchResult<unknown>) =>
  vi.mocked(fetchData).mockResolvedValue(result);

beforeEach(() => {
  vi.mocked(fetchData).mockReset();
});

describe("getSpells", () => {
  it("returns the data on success", async () => {
    const data = { count: 0, results: [] };
    mockResult({ success: true, data });

    await expect(getSpells()).resolves.toEqual(data);
  });

  it("throws with the fetch error as cause on failure, even for a 404", async () => {
    const error = { kind: "http", status: 404 } as const;
    mockResult({ success: false, error });

    await expect(getSpells()).rejects.toMatchObject({
      message: "Failed to fetch spell list",
      cause: error,
    });
  });
});

describe("getSpell", () => {
  it("requests the encoded id and returns the data on success", async () => {
    const data = { name: "Fireball" };
    mockResult({ success: true, data });

    await expect(getSpell("fire ball")).resolves.toEqual(data);
    expect(fetchData).toHaveBeenCalledWith(
      expect.stringMatching(/\/fire%20ball$/),
      expect.anything(),
    );
  });

  it("calls notFound when the API returns 404", async () => {
    mockResult({ success: false, error: { kind: "http", status: 404 } });

    await expect(getSpell("missing")).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("throws with the id and the fetch error as cause on other failures", async () => {
    const error = { kind: "http", status: 500 } as const;
    mockResult({ success: false, error });

    await expect(getSpell("broken")).rejects.toMatchObject({
      message: 'Failed to fetch spell "broken"',
      cause: error,
    });
  });
});
