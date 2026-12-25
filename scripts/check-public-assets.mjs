// Fails when a file under public/ carries metadata that can identify a place or
// a device: EXIF blocks or XMP packets with GPS data. Phone photos embed both.
// Strip them before committing, e.g. `magick in.jpg -strip public/out.webp`.
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const root = join(import.meta.dirname, "..", "public");
const imageExtensions = /\.(png|jpe?g|webp|gif|avif|heic|tiff?)$/i;

const markers = [
  { label: "EXIF block", bytes: Buffer.from("Exif\0\0", "latin1") },
  { label: "PNG eXIf chunk", bytes: Buffer.from("eXIf", "latin1") },
  { label: "GPS data", bytes: Buffer.from("GPSLatitude", "latin1") },
  { label: "GPS data", bytes: Buffer.from("GPSLongitude", "latin1") },
];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (imageExtensions.test(entry.name)) yield path;
  }
}

const problems = [];
for await (const file of walk(root)) {
  const data = await readFile(file);
  const found = new Set(markers.filter((m) => data.includes(m.bytes)).map((m) => m.label));
  if (found.size > 0) problems.push(`${relative(process.cwd(), file)}: ${[...found].join(", ")}`);
}

if (problems.length > 0) {
  console.error(
    "Images in public/ still carry metadata. Strip it before committing:\n" + problems.map((p) => `  ${p}`).join("\n"),
  );
  process.exit(1);
}
console.log("public/ images carry no EXIF or GPS metadata.");
