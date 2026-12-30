"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { MobileMenu } from "@/components/mobile-menu";
import { isCurrent, siteNav } from "@/components/site-nav";
import { SiteSearch, type SearchGroups } from "@/components/site-search";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

interface Props {
  name: string;
  contactHref: string;
  search: SearchGroups;
  social: readonly { label: string; href: string }[];
}

export function SiteHeader({ name, contactHref, social, search }: Props) {
  const pathname = usePathname();

  return (
    <header className="border-b print:hidden">
      <div className="mx-auto flex h-[72px] max-w-[1168px] items-center justify-between gap-4 px-6 sm:h-[84px]">
        <Link
          href="/"
          className="rounded-md text-xl font-semibold tracking-tight focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1"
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
                      className="px-3 text-[15px] font-medium text-muted-foreground hover:text-foreground data-active:text-foreground"
                      render={<Link href={item.href} />}
                    >
                      {item.label}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
          <SiteSearch groups={search} />
          <ThemeToggle />
          <a
            href={contactHref}
            className={buttonVariants({ size: "lg", className: "ml-2 hidden h-11 px-5 text-[15px] sm:inline-flex" })}
          >
            Get in touch
          </a>
          <MobileMenu pathname={pathname} contactHref={contactHref} social={social} />
        </div>
      </div>
    </header>
  );
}
