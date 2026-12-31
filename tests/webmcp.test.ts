import { afterEach, describe, expect, it, vi } from "vitest";

import { getModelContext, registerTools, toolCallLog, type ModelContext, type WebMcpTool } from "@/lib/agent/webmcp";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getModelContext", () => {
  it("returns null outside a browser", () => {
    expect(getModelContext()).toBeNull();
  });

  it("returns null when the browser has no WebMCP", () => {
    vi.stubGlobal("document", {});
    expect(getModelContext()).toBeNull();
  });

  it("returns document.modelContext when it can register tools", () => {
    const modelContext = { registerTool: vi.fn() };
    vi.stubGlobal("document", { modelContext });
    expect(getModelContext()).toBe(modelContext);
  });
});

describe("registerTools", () => {
  const tool = (name: string): WebMcpTool => ({ name, description: name, execute: () => null });

  it("registers every tool with the abort signal", () => {
    const registerTool = vi.fn<ModelContext["registerTool"]>();
    const { signal } = new AbortController();
    registerTools({ registerTool }, [tool("a"), tool("b")], signal);
    expect(registerTool).toHaveBeenCalledTimes(2);
    expect(registerTool.mock.calls.map(([registered]) => registered.name)).toEqual(["a", "b"]);
    expect(registerTool.mock.calls[1]?.[1]).toEqual({ signal });
  });

  it("skips a tool that throws or rejects and keeps registering the rest", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const registerTool = vi
      .fn<ModelContext["registerTool"]>()
      .mockImplementationOnce(() => {
        throw new Error("changed API");
      })
      .mockImplementationOnce(() => Promise.reject(new Error("rejected")))
      .mockImplementationOnce(() => undefined);
    expect(() => {
      registerTools({ registerTool }, [tool("a"), tool("b"), tool("c")], new AbortController().signal);
    }).not.toThrow();
    await vi.waitFor(() => {
      expect(warn).toHaveBeenCalledTimes(2);
    });
    expect(registerTool).toHaveBeenCalledTimes(3);
    warn.mockRestore();
  });
});

describe("toolCallLog", () => {
  it("records calls newest first, keeps 20 and notifies subscribers", () => {
    const listener = vi.fn();
    const unsubscribe = toolCallLog.subscribe(listener);
    for (let i = 0; i < 25; i++) toolCallLog.record({ name: `tool_${i}`, input: {}, ok: true });
    const calls = toolCallLog.snapshot();
    expect(calls).toHaveLength(20);
    expect(calls[0]?.name).toBe("tool_24");
    expect(listener).toHaveBeenCalledTimes(25);
    unsubscribe();
    toolCallLog.record({ name: "after", input: {}, ok: true });
    expect(listener).toHaveBeenCalledTimes(25);
    expect(toolCallLog.serverSnapshot()).toEqual([]);
  });
});
