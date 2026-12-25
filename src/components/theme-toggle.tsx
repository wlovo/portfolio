"use client";

import { setTheme } from "@/components/theme";

export function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      className="rounded px-2 py-1 text-muted hover:text-foreground"
      onClick={() => {
        setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark");
      }}
    >
      ◐
    </button>
  );
}
