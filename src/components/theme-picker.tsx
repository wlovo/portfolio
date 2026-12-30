"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";

import { getTheme, setTheme, type Theme } from "@/components/theme";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const options = [
  { value: "dark", label: "Dark", Icon: MoonIcon },
  { value: "light", label: "Light", Icon: SunIcon },
] as const;

/**
 * Dark or light as a toggle group. Until the visitor picks one, it shows the theme their system
 * setting gives. Renders only on the client, inside the menu sheet.
 */
export function ThemePicker() {
  const [theme, setThemeState] = useState<Theme>(() =>
    getTheme() === "system" ? (document.documentElement.classList.contains("dark") ? "dark" : "light") : getTheme(),
  );

  return (
    <ToggleGroup
      aria-label="Theme"
      variant="outline"
      value={[theme]}
      onValueChange={(value: string[]) => {
        const next = value[0] as Theme | undefined;
        if (!next) return;
        setTheme(next);
        setThemeState(next);
      }}
    >
      {options.map(({ value, label, Icon }) => (
        <ToggleGroupItem key={value} value={value} aria-label={label} className="flex-1">
          <Icon />
          {label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
