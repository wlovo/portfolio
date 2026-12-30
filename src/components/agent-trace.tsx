"use client";

import { CheckIcon, LoaderCircleIcon, XIcon } from "lucide-react";
import { useSyncExternalStore } from "react";

import { Trace, TraceDescription, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";
import { toolCallLog } from "@/lib/agent/webmcp";

export interface TraceStep {
  title: string;
  description: string;
  code?: boolean;
  running?: boolean;
}

/**
 * Shows the tool calls a browser agent makes on this page as a shadcn Trace. Until an agent
 * calls one, it shows an example run, labeled as such.
 */
export function AgentTrace({ example }: { example: readonly TraceStep[] }) {
  const calls = useSyncExternalStore(toolCallLog.subscribe, toolCallLog.snapshot, toolCallLog.serverSnapshot);
  const live = calls.length > 0;
  const steps: TraceStep[] = live
    ? calls.map((call) => ({
        title: `${call.name}(${JSON.stringify(call.input ?? {})})`,
        description: call.ok ? "ok" : "error",
        code: true,
      }))
    : [...example];

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <p className="text-[13px] font-medium tracking-wide text-muted-foreground uppercase">
        {live ? "Your agent on this page" : "Example agent run"}
      </p>
      <Trace aria-live="polite" className="gap-3">
        {steps.map((step, index) => (
          <TraceLine key={`${step.title}-${index}`} status={step.running ? "running" : undefined}>
            <TraceIcon>
              {step.running ? (
                <LoaderCircleIcon className="motion-safe:animate-spin" />
              ) : step.description === "error" ? (
                <XIcon className="text-destructive" />
              ) : (
                <CheckIcon className="text-success" />
              )}
            </TraceIcon>
            <TraceTitle className={step.code ? "font-mono text-foreground" : "text-foreground"}>
              {step.title}
            </TraceTitle>
            <TraceDescription className="text-muted-foreground">{step.description}</TraceDescription>
          </TraceLine>
        ))}
      </Trace>
    </div>
  );
}
