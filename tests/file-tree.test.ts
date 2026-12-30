import { describe, expect, it } from "vitest";

import { fileTree } from "@/lib/file-tree";

const names = (nodes: ReturnType<typeof fileTree>): unknown =>
  nodes.map((node) => (node.children.length > 0 ? { [node.name]: names(node.children) } : node.name));

describe("fileTree", () => {
  it("nests paths and lists folders before files", () => {
    expect(names(fileTree(["AGENTS.md", "src/app/page.tsx", "src/lib/tools.ts", "src/app/api/route.ts"]))).toEqual([
      { src: [{ app: [{ api: ["route.ts"] }, "page.tsx"] }, { lib: ["tools.ts"] }] },
      "AGENTS.md",
    ]);
  });

  it("keeps each node's full path", () => {
    expect(fileTree(["a/b.ts"])[0]?.children[0]?.path).toBe("a/b.ts");
  });

  it("ignores empty segments", () => {
    expect(names(fileTree(["/a//b.ts"]))).toEqual([{ a: ["b.ts"] }]);
  });
});
