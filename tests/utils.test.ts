import { describe, expect, it } from "vitest";

import { cn } from "@/lib/utils";

describe("cn", () => {
  it("joins class names and drops falsy ones", () => {
    expect(cn("px-2", false, undefined, "text-sm")).toBe("px-2 text-sm");
  });

  it("lets a later Tailwind class win over an earlier one", () => {
    expect(cn("px-2 text-muted-foreground", "px-4", { "text-primary": true })).toBe("px-4 text-primary");
  });
});
