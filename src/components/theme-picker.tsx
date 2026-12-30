"use client";

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";

import { getTheme, setTheme, type Theme } from "@/components/theme";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const options = [
  { value: "light", label: "Light", Icon: SunIcon },
  { value: "dark", label: "Dark", Icon: MoonIcon },
  { value: "system", label: "System", Icon: MonitorIcon },
] as const satisfies readonly { value: Theme; label: string; Icon: unknown }[];

/** Light, dark or system theme as a toggle group. Renders only on the client, inside the menu sheet. */
export function ThemePicker() {
  const [theme, setThemeState] = useState<Theme>(getTheme);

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
