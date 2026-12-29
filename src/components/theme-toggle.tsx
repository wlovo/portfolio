"use client";

import { MoonIcon, SunIcon } from "lucide-react";

import { setTheme } from "@/components/theme";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle dark mode"
      className="text-muted-foreground"
      onClick={() => {
        setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark");
      }}
    >
      <SunIcon className="hidden dark:block" />
      <MoonIcon className="dark:hidden" />
    </Button>
  );
}
