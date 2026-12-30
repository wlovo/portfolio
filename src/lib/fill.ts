/** Replaces `{name}` placeholders in content text, such as `{years}`; unknown names stay as written. */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (match, name: string) => (name in values ? String(values[name]) : match));
}
