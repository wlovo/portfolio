/**
 * Minimal typings for WebMCP (W3C Web Machine Learning CG draft).
 * Chrome exposes it as `document.modelContext` (origin trial Chrome 149-162,
 * or chrome://flags/#enable-webmcp-testing; the older `navigator.modelContext`
 * was removed in Chrome 152). Without a valid token or the flag it's undefined.
 * https://developer.chrome.com/docs/ai/webmcp
 */

export type WebMcpToolAnnotations = {
  readOnlyHint?: boolean;
  untrustedContentHint?: boolean;
  consequentialHint?: boolean;
};

export type WebMcpTool = {
  name: string;
  description: string;
  inputSchema?: Record<string, unknown>;
  annotations?: WebMcpToolAnnotations;
  execute: (input: Record<string, unknown>, options: { signal: AbortSignal }) => unknown | Promise<unknown>;
};

export type ModelContext = {
  registerTool: (tool: WebMcpTool, options?: { signal?: AbortSignal }) => Promise<unknown> | unknown;
};

/** Returns the page's model context, or null where WebMCP isn't available. */
export function getModelContext(): ModelContext | null {
  if (typeof document === "undefined") return null;
  const fromDocument = (document as Document & { modelContext?: ModelContext }).modelContext;
  return fromDocument && typeof fromDocument.registerTool === "function" ? fromDocument : null;
}

/** A tiny observable log of tool calls, so the Agent panel can show them live. */
export type ToolCall = { id: number; name: string; input: unknown; at: number; ok: boolean };

type Listener = () => void;
let calls: ToolCall[] = [];
let nextId = 1;
const listeners = new Set<Listener>();

export const toolCallLog = {
  record(call: Omit<ToolCall, "id" | "at">) {
    calls = [{ ...call, id: nextId++, at: Date.now() }, ...calls].slice(0, 20);
    listeners.forEach((listener) => listener());
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  snapshot: () => calls,
  serverSnapshot: (): ToolCall[] => [],
};
