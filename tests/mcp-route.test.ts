import { describe, expect, it } from "vitest";

import { POST } from "@/app/api/mcp/route";
import { portfolioTools } from "@/lib/agent/tools";

/** Sends one JSON-RPC request to the MCP route and returns the parsed result. */
async function rpc(method: string, params: Record<string, unknown> = {}) {
  const response = await POST(
    new Request("http://localhost/api/mcp", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    }),
  );
  expect(response.status).toBe(200);
  const text = await response.text();
  // Streamable HTTP may answer as JSON or as a server-sent event.
  const json = text.trimStart().startsWith("{") ? text : (/^data: (.*)$/m.exec(text)?.[1] ?? "");
  return (JSON.parse(json) as { result: Record<string, unknown> }).result;
}

describe("/api/mcp", () => {
  it("lists every portfolio tool as read-only", async () => {
    const result = (await rpc("tools/list")) as { tools: { name: string; annotations?: { readOnlyHint?: boolean } }[] };
    expect(result.tools.map((tool) => tool.name).sort()).toEqual(portfolioTools.map((tool) => tool.name).sort());
    for (const tool of result.tools) expect(tool.annotations?.readOnlyHint).toBe(true);
  });

  it("runs a tool and returns its JSON", async () => {
    const result = (await rpc("tools/call", { name: "list_projects", arguments: { tag: "go" } })) as {
      content: { type: string; text: string }[];
    };
    const projects = JSON.parse(result.content[0]?.text ?? "[]") as { slug: string }[];
    expect(projects.map((project) => project.slug)).toEqual(["dev-env-mcp"]);
  });
});
