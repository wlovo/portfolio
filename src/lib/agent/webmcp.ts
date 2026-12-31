/**
 * Minimal typings for WebMCP (W3C Web Machine Learning CG draft).
 * Chrome exposes it as `document.modelContext` (origin trial Chrome 149-166,
 * or chrome://flags/#enable-webmcp-testing; the older `navigator.modelContext`
 * was removed in Chrome 152). Without a valid token or the flag it's undefined.
 * https://developer.chrome.com/docs/ai/webmcp
 */

interface WebMcpToolAnnotations {
  readOnlyHint?: boolean;
  untrustedContentHint?: boolean;
  consequentialHint?: boolean;
}

export interface WebMcpTool {
  name: string;
  description: string;
  inputSchema?: Record<string, unknown>;
  annotations?: WebMcpToolAnnotations;
  /** Agents may call a tool with no arguments at all, so `input` can be undefined. */
  execute: (input: Record<string, unknown> | undefined, options: { signal: AbortSignal }) => unknown;
}

export interface ModelContext {
  registerTool: (tool: WebMcpTool, options?: { signal?: AbortSignal }) => unknown;
}

/** Returns the page's model context, or null where WebMCP isn't available. */
export function getModelContext(): ModelContext | null {
  if (typeof document === "undefined") return null;
  const fromDocument = (document as Document & { modelContext?: ModelContext }).modelContext;
  return fromDocument && typeof fromDocument.registerTool === "function" ? fromDocument : null;
}

/**
 * Registers each tool and never throws. WebMCP is an origin trial whose API
 * can change or go away, so a tool that fails to register, by a thrown error
 * or a rejected promise, is logged and skipped and the page carries on.
 * Aborting `signal` unregisters every tool.
 */
export function registerTools(modelContext: ModelContext, tools: WebMcpTool[], signal: AbortSignal): void {
  const warn = (tool: WebMcpTool, error: unknown) => {
    console.warn(`WebMCP: could not register ${tool.name}`, error);
  };
  for (const tool of tools) {
    try {
      Promise.resolve(modelContext.registerTool(tool, { signal })).catch((error: unknown) => {
        warn(tool, error);
      });
    } catch (error) {
      warn(tool, error);
    }
  }
}

/** A tiny observable log of tool calls, so the Agent panel can show them live. */
export interface ToolCall {
  id: number;
  name: string;
  input: unknown;
  at: number;
  ok: boolean;
}

type Listener = () => void;
let calls: ToolCall[] = [];
let nextId = 1;
const listeners = new Set<Listener>();

export const toolCallLog = {
  record: (call: Omit<ToolCall, "id" | "at">) => {
    calls = [{ ...call, id: nextId++, at: Date.now() }, ...calls].slice(0, 20);
    listeners.forEach((listener) => {
      listener();
    });
  },
  // Arrow functions, so React can call these without binding `this`.
  subscribe: (listener: Listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  snapshot: () => calls,
  serverSnapshot: (): ToolCall[] => [],
};
