"use client";

import { useState } from "react";

const shownOnPhones = 3;

/**
 * A job's accomplishments. Phones show the first few with a button for the rest; wider
 * screens and print always show every one.
 */
export function ResumeHighlights({ items, company }: { items: readonly string[]; company: string }) {
  const [open, setOpen] = useState(false);
  const hidden = items.length - shownOnPhones;

  return (
    <div className="flex flex-col gap-2">
      <ul className="flex list-disc flex-col gap-1.5 pl-5">
        {items.map((item, index) => (
          <li
            key={item}
            className={index >= shownOnPhones && !open ? "hidden sm:list-item print:list-item" : undefined}
          >
            {item}
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <button
          type="button"
          aria-expanded={open}
          className="w-fit rounded-md text-sm font-medium text-primary hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 sm:hidden print:hidden"
          onClick={() => {
            setOpen(!open);
          }}
        >
          {open ? "Show fewer highlights" : `Show all ${items.length} highlights`}
          <span className="sr-only"> at {company}</span>
        </button>
      )}
    </div>
  );
}
