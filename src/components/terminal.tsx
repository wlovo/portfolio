"use client";

import { useSyncExternalStore, type ReactNode } from "react";

import { toolCallLog } from "@/lib/agent/webmcp";

/**
 * The terminal-style greeting that every version of this site has opened with.
 * In v4 it also streams the tool calls a visitor's browser agent makes through
 * WebMCP, so people can watch an agent use the site.
 */
export function Terminal({ children }: { children: ReactNode }) {
  const calls = useSyncExternalStore(toolCallLog.subscribe, toolCallLog.snapshot, toolCallLog.serverSnapshot);

  return (
    <div className="overflow-hidden rounded-xl border bg-card font-mono text-sm text-card-foreground shadow-sm">
      <div className="flex items-center gap-1.5 border-b px-3 py-2" aria-hidden>
        <span className="size-3 rounded-full bg-red-500" />
        <span className="size-3 rounded-full bg-yellow-500" />
        <span className="size-3 rounded-full bg-green-500" />
        <span className="ml-3 text-xs text-muted-foreground">wlovo — zsh</span>
      </div>
      <div className="space-y-1 p-4" aria-live="polite">
        {children}
        {[...calls].reverse().map((call) => (
          <p key={call.id}>
            <span className="text-primary">agent</span> <span className="text-muted-foreground">→</span> {call.name}(
            {JSON.stringify(call.input ?? {})}){" "}
            <span className={call.ok ? "text-success" : "text-destructive"}>{call.ok ? "ok" : "error"}</span>
          </p>
        ))}
        <p>
          <span className="text-primary">$</span>{" "}
          <span className="inline-block h-4 w-2 animate-pulse bg-current align-middle" />
        </p>
      </div>
    </div>
  );
}

/** One command and its output, rendered on the server. */
export function Command({ command, children }: { command: string; children: ReactNode }) {
  return (
    <>
      <p>
        <span className="text-primary">$</span> {command}
      </p>
      <p className="pb-1 text-muted-foreground">{children}</p>
    </>
  );
}
