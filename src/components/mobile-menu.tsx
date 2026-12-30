"use client";

import Link from "next/link";
import { ArrowRightIcon, MenuIcon } from "lucide-react";
import { useState } from "react";

import { isCurrent, siteNav } from "@/components/site-nav";
import { ThemePicker } from "@/components/theme-picker";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface Props {
  pathname: string;
  resumeHref?: string;
  contactHref: string;
  social: readonly { label: string; href: string }[];
}

/** The phone-sized menu: a sheet with the pages, the theme picker and contact links. */
export function MobileMenu({ pathname, resumeHref, contactHref, social }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
  };

  const linkClass =
    "flex items-center justify-between rounded-lg px-3 py-4 text-xl font-semibold hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 aria-[current=page]:text-primary";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon-sm" className="sm:hidden" aria-label="Open menu" />}>
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px]">
        <SheetHeader className="p-5">
          <SheetTitle className="text-[13px] font-medium tracking-wide text-muted-foreground uppercase">
            Menu
          </SheetTitle>
        </SheetHeader>
        <nav aria-label="Main" className="px-2">
          <ul className="flex flex-col">
            {siteNav.map((item) => {
              const current = isCurrent(item.href, pathname);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={linkClass}
                    onClick={close}
                  >
                    {item.label}
                    <ArrowRightIcon className="size-4 text-muted-foreground" aria-hidden />
                  </Link>
                </li>
              );
            })}
            {resumeHref && (
              <li>
                <a href={resumeHref} download className={linkClass}>
                  Résumé
                  <ArrowRightIcon className="size-4 text-muted-foreground" aria-hidden />
                </a>
              </li>
            )}
          </ul>
        </nav>
        <div className="mx-5 flex items-center justify-between border-t pt-5">
          <p className="text-muted-foreground">Theme</p>
          <ThemePicker />
        </div>
        <SheetFooter className="mt-auto gap-3 p-4">
          <a href={contactHref} className={buttonVariants({ size: "lg", className: "w-full" })}>
            Get in touch
          </a>
          <p className="flex justify-center gap-4 text-sm">
            {social.map((link) => (
              <a key={link.href} href={link.href} className="text-muted-foreground underline hover:text-foreground">
                {link.label}
              </a>
            ))}
          </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
