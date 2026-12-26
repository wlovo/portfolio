// Claude Code PostToolUse hook: formats the file an agent just wrote or edited,
// so its changes match Prettier before lint or CI sees them. Reads the hook's
// JSON from stdin and never fails the tool call.
import { execFileSync } from "node:child_process";
import { relative } from "node:path";

let input = "";
for await (const chunk of process.stdin) input += chunk;

try {
  const { tool_input: toolInput } = JSON.parse(input);
  const file = toolInput?.file_path;
  const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
  if (typeof file === "string" && !relative(root, file).startsWith("..")) {
    execFileSync("npx", ["prettier", "--write", "--ignore-unknown", file], { cwd: root, stdio: "ignore" });
  }
} catch {
  // Formatting is a convenience; lint and CI still check it.
}
