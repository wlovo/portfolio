"use client";

import { useSyncExternalStore } from "react";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { toolCallLog } from "@/lib/agent/webmcp";

export interface TerminalLine {
  command: string;
  output: string;
}

/**
 * The terminal-style greeting that every version of this site has opened with, as a shadcn
 * Code Block. It also streams the tool calls a visitor's browser agent makes through WebMCP,
 * so people can watch an agent use the site.
 */
export function Terminal({ lines }: { lines: readonly TerminalLine[] }) {
  const calls = useSyncExternalStore(toolCallLog.subscribe, toolCallLog.snapshot, toolCallLog.serverSnapshot);
  const text = lines.map((line) => `$ ${line.command}\n${line.output}`).join("\n");

  return (
    <CodeBlock className="bg-card shadow-sm">
      <CodeBlockHeader className="border-b pb-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <CodeBlockTitle className="font-mono font-normal text-muted-foreground">zsh</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={text} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers wrap aria-label="Terminal" aria-live="polite" className="pt-3">
        {lines.flatMap((line) => [
          <CodeBlockLine key={`${line.command}-command`}>
            <span className="text-primary">$</span> {line.command}
          </CodeBlockLine>,
          <CodeBlockLine key={`${line.command}-output`} className="text-muted-foreground">
            {line.output}
          </CodeBlockLine>,
        ])}
        {[...calls].reverse().map((call) => (
          <CodeBlockLine key={call.id}>
            <span className="text-primary">agent</span> <span className="text-muted-foreground">→</span> {call.name}(
            {JSON.stringify(call.input ?? {})}){" "}
            <span className={call.ok ? "text-success" : "text-destructive"}>{call.ok ? "ok" : "error"}</span>
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
