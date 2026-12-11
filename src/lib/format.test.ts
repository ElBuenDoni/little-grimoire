import { describe, expect, it } from "vitest";
import { levelLabel, truncate } from "@/lib/format";

describe("levelLabel", () => {
  it("labels level 0 as a cantrip", () => {
    expect(levelLabel(0)).toBe("Cantrip");
  });

  it("labels other levels with their number", () => {
    expect(levelLabel(1)).toBe("Level 1");
    expect(levelLabel(9)).toBe("Level 9");
  });
});

describe("truncate", () => {
  it("returns short text unchanged", () => {
    expect(truncate("Fireball", 160)).toBe("Fireball");
  });

  it("returns text exactly at the limit unchanged", () => {
    expect(truncate("abcde", 5)).toBe("abcde");
  });

  it("cuts long text and appends an ellipsis within the limit", () => {
    const result = truncate("abcdefghij", 5);
    expect(result).toBe("abcd…");
    expect(result).toHaveLength(5);
  });

  it("trims trailing whitespace before the ellipsis", () => {
    expect(truncate("abc   defgh", 5)).toBe("abc…");
  });
});
