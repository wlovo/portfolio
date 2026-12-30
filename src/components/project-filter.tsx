"use client";

import { useState, type ReactNode } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const filters = [
  { value: "all", label: "All" },
  { value: "ai", label: "AI and agents" },
  { value: "web", label: "Web apps" },
  { value: "research", label: "Research" },
] as const;

type Filter = (typeof filters)[number]["value"];

export interface FilterableItem {
  key: string;
  category?: string;
  node: ReactNode;
}

/**
 * The projects page filter: a shadcn Toggle Group over the project grid. The grid is rendered
 * on the server; without JavaScript every project shows.
 */
export function ProjectFilter({ items }: { items: readonly FilterableItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = items.filter((item) => filter === "all" || item.category === filter);

  return (
    <div className="flex flex-col gap-8">
      <ToggleGroup
        aria-label="Filter projects"
        variant="outline"
        className="flex-wrap"
        value={[filter]}
        onValueChange={(value: string[]) => {
          const next = filters.find((option) => option.value === value[0]);
          if (next) setFilter(next.value);
        }}
      >
        {filters.map((option) => (
          <ToggleGroupItem key={option.value} value={option.value}>
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "project" : "projects"} shown
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => (
          <div key={item.key} className="flex">
            {item.node}
          </div>
        ))}
      </div>
    </div>
  );
}
