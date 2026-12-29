"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { z } from "zod";

import { portfolioTools } from "@/lib/agent/tools";
import { getModelContext, toolCallLog, type WebMcpTool } from "@/lib/agent/webmcp";
import { setTheme, type Theme } from "@/components/theme";

const pages = { home: "/", projects: "/projects", about: "/about" } as const;

/**
 * Registers the portfolio's tools with the visitor's browser agent through
 * WebMCP. Progressive enhancement: where WebMCP isn't available this renders
 * a short note and registers nothing, and the site works as usual.
 */
export function WebMcpTools() {
  const router = useRouter();
  const [supported, setSupported] = useState<boolean | null>(null);
  const log = useSyncExternalStore(toolCallLog.subscribe, toolCallLog.snapshot, toolCallLog.serverSnapshot);

  useEffect(() => {
    const modelContext = getModelContext();
    // Feature detection has to run after hydration, so this sets state once.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupported(Boolean(modelContext));
    if (!modelContext) return;

    const controller = new AbortController();

    const contentTools: WebMcpTool[] = portfolioTools.map((tool) => ({
      name: tool.name,
      description: tool.description,
      inputSchema: z.toJSONSchema(tool.inputSchema),
      annotations: { readOnlyHint: true },
      execute: (input) => {
        const parsed = tool.inputSchema.safeParse(input ?? {});
        toolCallLog.record({ name: tool.name, input, ok: parsed.success });
        if (!parsed.success) return { error: z.prettifyError(parsed.error) };
        return tool.run(parsed.data);
      },
    }));

    const pageTools: WebMcpTool[] = [
      {
        name: "navigate_to",
        description: "Open a page of this portfolio: home, projects or about.",
        inputSchema: {
          type: "object",
          properties: { page: { type: "string", enum: Object.keys(pages) } },
          required: ["page"],
        },
        execute: (input) => {
          const page = input?.page;
          const ok = typeof page === "string" && page in pages;
          toolCallLog.record({ name: "navigate_to", input, ok });
          if (!ok) return { error: `Unknown page. Use one of: ${Object.keys(pages).join(", ")}.` };
          const path = pages[page as keyof typeof pages];
          router.push(path);
          return { opened: path };
        },
      },
      {
        name: "show_project",
        description: "Scroll to a project card on the projects page and highlight it. Use a slug from list_projects.",
        inputSchema: { type: "object", properties: { slug: { type: "string" } }, required: ["slug"] },
        execute: (input) => {
          const slug = typeof input?.slug === "string" ? input.slug : "";
          const ok = /^[a-z0-9-]+$/.test(slug);
          toolCallLog.record({ name: "show_project", input, ok });
          if (!ok) return { error: "Invalid slug." };
          router.push(`/projects#${slug}`);
          return { opened: `/projects#${slug}` };
        },
      },
      {
        name: "set_theme",
        description: "Switch this site between light, dark and system color themes.",
        inputSchema: {
          type: "object",
          properties: { theme: { type: "string", enum: ["light", "dark", "system"] } },
          required: ["theme"],
        },
        execute: (input) => {
          const theme = input?.theme;
          const ok = theme === "light" || theme === "dark" || theme === "system";
          toolCallLog.record({ name: "set_theme", input, ok });
          if (!ok) return { error: "Theme must be light, dark or system." };
          setTheme(theme satisfies Theme);
          return { theme };
        },
      },
    ];

    for (const tool of [...contentTools, ...pageTools]) {
      Promise.resolve(modelContext.registerTool(tool, { signal: controller.signal })).catch((error: unknown) => {
        console.warn(`WebMCP: could not register ${tool.name}`, error);
      });
    }
    return () => {
      controller.abort();
    };
  }, [router]);

  return (
    <details className="group rounded-lg border border-black/10 p-3 text-sm dark:border-white/15">
      <summary className="cursor-pointer font-medium select-none">
        Agent mode{" "}
        <span className="text-xs font-normal text-muted-foreground">
          {supported === null
            ? "checking…"
            : supported
              ? "WebMCP tools are live in this browser"
              : "WebMCP isn't available in this browser"}
        </span>
      </summary>
      <div className="mt-3 space-y-2">
        <p>
          This site exposes typed tools to AI agents: in the browser through WebMCP, and to any MCP client at{" "}
          <code className="rounded bg-black/5 px-1 dark:bg-white/10">/api/mcp</code>.
        </p>
        {supported === false && (
          <p className="text-xs text-muted-foreground">
            WebMCP is a Chrome origin trial. To try it, turn on{" "}
            <code className="rounded bg-black/5 px-1 dark:bg-white/10">chrome://flags/#enable-webmcp-testing</code> and
            relaunch Chrome.
          </p>
        )}
        {supported && (
          <ul className="space-y-1 font-mono text-xs" aria-live="polite">
            {log.length === 0 && <li className="text-muted-foreground">No tool calls yet.</li>}
            {log.map((call) => (
              <li key={call.id}>
                {call.ok ? "✓" : "✗"} {call.name}({JSON.stringify(call.input)})
              </li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}
