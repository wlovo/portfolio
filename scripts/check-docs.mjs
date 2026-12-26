// Validates docs/ as an Open Knowledge Format (OKF) v0.3 bundle, plus this repo's
// own conventions: every concept has a title, description and status, is listed
// in its directory's index.md, and cites only sources it declares. Fails on any
// problem so CI and the pre-commit hook catch it.
import { existsSync, statSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { parse } from "yaml";

const root = resolve(import.meta.dirname, "..", "docs");
const problems = [];
const report = (file, message) => problems.push(`${relative(process.cwd(), file)}: ${message}`);

const STATUSES = new Set(["draft", "stable", "deprecated"]);
const ADR_STATUSES = new Set(["accepted", "proposed", "superseded"]);
const TIMESTAMP = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2}))?$/;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (entry.name.endsWith(".md")) yield path;
  }
}

/** Splits a file into its YAML frontmatter (or null) and its body. */
function split(text, file) {
  if (!text.startsWith("---\n")) return { data: null, body: text };
  const end = text.indexOf("\n---\n", 4);
  if (end === -1) {
    report(file, "frontmatter has no closing ---");
    return { data: null, body: text };
  }
  try {
    const data = parse(text.slice(4, end), { uniqueKeys: true });
    if (data === null || typeof data !== "object" || Array.isArray(data)) {
      report(file, "frontmatter must be a YAML mapping");
      return { data: null, body: text.slice(end + 5) };
    }
    return { data, body: text.slice(end + 5) };
  } catch (error) {
    report(file, `frontmatter isn't valid YAML: ${error.message.split("\n")[0]}`);
    return { data: null, body: text.slice(end + 5) };
  }
}

const isTimestamp = (value) => value instanceof Date || (typeof value === "string" && TIMESTAMP.test(value));

/** Relative Markdown link targets in a body, without fragments. */
function links(body) {
  const targets = [];
  for (const match of body.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = match[1].split("#")[0];
    if (target && !/^[a-z]+:/i.test(target)) targets.push(target);
  }
  return targets;
}

function resolveLink(file, target) {
  return target.startsWith("/") ? join(root, target) : resolve(dirname(file), decodeURIComponent(target));
}

const listed = new Map(); // directory -> set of absolute paths linked from its index.md
const concepts = [];

for await (const file of walk(root)) {
  const text = await readFile(file, "utf8");
  const name = file.split("/").pop();
  const { data, body } = split(text, file);

  for (const target of links(body)) {
    const path = resolveLink(file, target);
    if (!path.startsWith(root)) report(file, `link leaves the bundle: ${target}`);
    else if (!existsSync(path)) report(file, `broken link: ${target}`);
  }

  if (name === "index.md") {
    const isRoot = dirname(file) === root;
    if (isRoot && (data === null || typeof data.okf_version !== "string")) {
      report(file, 'the bundle root index.md needs okf_version as a quoted string, e.g. "0.3"');
    }
    if (!isRoot && data !== null) report(file, "an index.md below the root has no frontmatter");
    listed.set(dirname(file), new Set(links(body).map((target) => resolveLink(file, target))));
    continue;
  }

  if (name === "log.md") {
    const dates = [...body.matchAll(/^## (.+)$/gm)].map((match) => match[1].trim());
    for (const date of dates)
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) report(file, `log heading isn't YYYY-MM-DD: ${date}`);
    if (dates.join() !== [...dates].sort().reverse().join()) report(file, "log dates must run newest first");
    continue;
  }

  if (data === null) {
    report(file, "every document in docs/ needs OKF frontmatter with a type");
    continue;
  }
  concepts.push(file);
  if (typeof data.type !== "string" || data.type.trim() === "") report(file, "type is required");
  for (const key of ["title", "description"]) if (typeof data[key] !== "string") report(file, `${key} is required`);
  const status = data.status ?? "stable";
  if (!STATUSES.has(status)) report(file, `status must be draft, stable or deprecated, not ${status}`);
  if (data.superseded_by !== undefined && status !== "deprecated") {
    report(file, "superseded_by only goes with status: deprecated");
  }
  if (data.type === "Decision" && !ADR_STATUSES.has(data["x-adr-status"])) {
    report(file, "a Decision needs x-adr-status: accepted, proposed or superseded");
  }
  if (data.generated !== undefined && (typeof data.generated?.by !== "string" || !isTimestamp(data.generated.at))) {
    report(file, "generated needs by (an actor) and at (an RFC 3339 timestamp)");
  }
  const verified = data.verified === undefined ? [] : [data.verified].flat();
  for (const event of verified) {
    if (typeof event?.by !== "string" || !isTimestamp(event.at)) report(file, "each verified event needs by and at");
  }
  if (data.stale_after != null && !isTimestamp(data.stale_after)) report(file, "stale_after isn't a valid timestamp");

  const sourceIds = new Set((data.sources ?? []).map((source) => source?.id).filter(Boolean));
  for (const source of data.sources ?? [])
    if (typeof source?.resource !== "string") report(file, "each source needs a resource");
  for (const [, label] of body.matchAll(/\[\^([^\]]+)\](?!:)/g)) {
    if (!sourceIds.has(label)) report(file, `footnote [^${label}] has no matching sources id`);
  }
}

for (const file of concepts) {
  const dir = dirname(file);
  const index = listed.get(dir);
  if (!index) report(file, `its directory has no index.md`);
  else if (!index.has(file)) report(file, `isn't listed in ${relative(process.cwd(), join(dir, "index.md"))}`);
}
for (const dir of listed.keys()) {
  if (dir === root) continue;
  const parent = listed.get(dirname(dir));
  if (parent && ![...parent].some((path) => path === dir || path === `${dir}/` || path.startsWith(`${dir}/`))) {
    report(join(dir, "index.md"), "this directory isn't linked from its parent index.md");
  }
}

if (!statSync(root, { throwIfNoEntry: false })) problems.push("docs/ is missing");
if (problems.length > 0) {
  console.error(
    `The knowledge base in docs/ has ${problems.length} problem(s):\n${problems.map((p) => `  ${p}`).join("\n")}`,
  );
  process.exit(1);
}
console.log(`docs/ is a valid OKF bundle: ${concepts.length} concepts, all indexed.`);
