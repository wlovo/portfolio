/**
 * The site's main pages, in the order the header and the mobile menu list them. The home page
 * is labeled "Work" in the redesign; the wordmark also links to it.
 */
export const siteNav = [
  { href: "/", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Résumé" },
] as const;

/** Whether a nav item stands for the page at `pathname`. */
export function isCurrent(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
