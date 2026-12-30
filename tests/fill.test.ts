import { describe, expect, it } from "vitest";

import { fill } from "@/lib/fill";

describe("fill", () => {
  it("replaces known placeholders", () => {
    expect(fill("{years} years, {projects} projects", { years: 7, projects: "5" })).toBe("7 years, 5 projects");
  });

  it("leaves unknown placeholders as written", () => {
    expect(fill("{years} and {other}", { years: 7 })).toBe("7 and {other}");
  });
});
