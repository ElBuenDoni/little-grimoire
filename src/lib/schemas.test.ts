import { describe, expect, it } from "vitest";
import { spellDetailsSchema, spellListSchema } from "@/lib/schemas";

const fireball = {
  name: "Fireball",
  level: 3,
  desc: ["A bright streak flashes from your pointing finger..."],
  range: "150 feet",
  ritual: false,
  duration: "Instantaneous",
  concentration: false,
  casting_time: "1 action",
  school: { name: "Evocation" },
};

describe("spellListSchema", () => {
  it("accepts a valid list", () => {
    const list = {
      count: 1,
      results: [
        {
          index: "fireball",
          name: "Fireball",
          level: 3,
          url: "/api/spells/fireball",
        },
      ],
    };
    expect(spellListSchema.safeParse(list).success).toBe(true);
  });

  it("rejects a list without results", () => {
    expect(spellListSchema.safeParse({ count: 0 }).success).toBe(false);
  });
});

describe("spellDetailsSchema", () => {
  it("accepts a valid spell and strips unknown fields", () => {
    const result = spellDetailsSchema.safeParse({ ...fireball, extra: 1 });
    expect(result.success).toBe(true);
    expect(result.data).toEqual(fireball);
  });

  it("rejects a spell missing a required field", () => {
    const { desc: _desc, ...withoutDesc } = fireball;
    expect(spellDetailsSchema.safeParse(withoutDesc).success).toBe(false);
  });

  it("rejects a field with the wrong type", () => {
    const result = spellDetailsSchema.safeParse({ ...fireball, level: "3" });
    expect(result.success).toBe(false);
  });
});
