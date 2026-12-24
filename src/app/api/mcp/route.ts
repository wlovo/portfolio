import { createMcpHandler } from "mcp-handler";

import { portfolioTools } from "@/lib/agent/tools";
import { site } from "@/lib/content";

/**
 * Remote MCP server (Streamable HTTP, stateless). Point any MCP client at
 * https://<site>/api/mcp to query the portfolio. Read-only, no auth needed.
 * Each call is one short function invocation, well inside Vercel Hobby limits.
 */
const handler = createMcpHandler(
  (server) => {
    for (const tool of portfolioTools) {
      server.registerTool(
        tool.name,
        {
          title: tool.title,
          description: tool.description,
          inputSchema: tool.inputSchema,
          annotations: { readOnlyHint: true, openWorldHint: false },
        },
        // The SDK validates input against the schema before calling this.
        async (input) => ({
          content: [{ type: "text", text: JSON.stringify(tool.run(input), null, 2) }],
        }),
      );
    }
  },
  {
    serverInfo: { name: `${site.name.toLowerCase().replace(/\s+/g, "-")}-portfolio`, version: "4.0.0" },
    instructions: `Read-only tools for ${site.fullName}'s portfolio: profile, projects, experience, education and skills.`,
  },
);

export { handler as GET, handler as POST };
