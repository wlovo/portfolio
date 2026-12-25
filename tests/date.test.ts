import { describe, expect, it } from "vitest";

import { experienceDuration } from "@/lib/date";

describe("experienceDuration", () => {
  it("counts whole years and months", () => {
    expect(experienceDuration("2019-06-01", new Date(2026, 11, 25))).toBe("7 years and 6 months");
  });

  it("doesn't count a month until its day has come", () => {
    expect(experienceDuration("2019-06-26", new Date(2026, 11, 25))).toBe("7 years and 5 months");
  });

  it("rejects a malformed date", () => {
    expect(() => experienceDuration("June 2019")).toThrow(/ISO date/);
  });
});
