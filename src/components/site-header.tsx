"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { MobileMenu } from "@/components/mobile-menu";
import { isCurrent, siteNav } from "@/components/site-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

interface Props {
  name: string;
  /** The résumé PDF, when site.json has one. */
  resumeHref?: string;
  contactHref: string;
  social: readonly { label: string; href: string }[];
}

export function SiteHeader({ name, resumeHref, contactHref, social }: Props) {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between gap-4">
      <Link
        href="/"
        className="rounded-md font-semibold tracking-tight focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1"
      >
        {name}
      </Link>
      <div className="flex items-center gap-1">
        <NavigationMenu aria-label="Main" className="hidden sm:flex">
          <NavigationMenuList>
            {siteNav.map((item) => {
              const current = isCurrent(item.href, pathname);
              return (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink
                    active={current}
                    aria-current={current ? "page" : undefined}
                    className="px-3 text-muted-foreground hover:text-foreground data-active:text-foreground"
                    render={<Link href={item.href} />}
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
            {resumeHref && (
              <NavigationMenuItem>
                <NavigationMenuLink
                  className="px-3 text-muted-foreground hover:text-foreground"
                  render={<a href={resumeHref} download />}
                >
                  Résumé
                </NavigationMenuLink>
              </NavigationMenuItem>
            )}
          </NavigationMenuList>
        </NavigationMenu>
        <ThemeToggle />
        <MobileMenu pathname={pathname} resumeHref={resumeHref} contactHref={contactHref} social={social} />
      </div>
    </header>
  );
}
