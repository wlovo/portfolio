export type Theme = "light" | "dark" | "system";

const KEY = "theme";

/** The theme the visitor picked, or "system" when they haven't picked one. */
export function getTheme(): Theme {
  const saved = localStorage.getItem(KEY);
  return saved === "light" || saved === "dark" ? saved : "system";
}

/**
 * Applies a theme by toggling the `dark` class on <html>, and remembers it. "system" follows
 * the visitor's light or dark setting and falls back to dark when they have none.
 */
export function setTheme(theme: Theme) {
  const dark = theme === "dark" || (theme === "system" && !matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.classList.toggle("dark", dark);
  if (theme === "system") localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, theme);
}

/** Inline script run before paint, so a saved theme never flashes. */
export const themeScript = `(()=>{try{const t=localStorage.getItem("${KEY}");const d=t==="dark"||(!t&&!matchMedia("(prefers-color-scheme: light)").matches);document.documentElement.classList.toggle("dark",d)}catch{}})()`;
