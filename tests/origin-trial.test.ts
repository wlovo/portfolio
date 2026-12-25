import { describe, expect, it } from "vitest";

import { originTrialHeaders } from "@/lib/agent/origin-trial";

describe("originTrialHeaders", () => {
  it("returns nothing when no token is set", () => {
    expect(originTrialHeaders(undefined)).toEqual([]);
    expect(originTrialHeaders("  ")).toEqual([]);
  });

  it("sends one Origin-Trial header per token", () => {
    expect(originTrialHeaders("aaa, bbb\nccc")).toEqual([
      { key: "Origin-Trial", value: "aaa" },
      { key: "Origin-Trial", value: "bbb" },
      { key: "Origin-Trial", value: "ccc" },
    ]);
  });
});
