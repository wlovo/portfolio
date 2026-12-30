import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface Props {
  eyebrow: string;
  title: ReactNode;
  id?: string;
  className?: string;
}

/** The small uppercase label over a section title, used across the redesign. */
export function SectionHeading({ eyebrow, title, id, className }: Props) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="text-[13px] font-medium tracking-wide text-primary uppercase">{eyebrow}</p>
      <h2 id={id} className="text-2xl font-semibold tracking-tight sm:text-[28px] sm:leading-9">
        {title}
      </h2>
    </div>
  );
}
