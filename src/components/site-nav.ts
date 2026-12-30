/** The site's main pages, in the order the header and the mobile menu list them. */
export const siteNav = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
] as const;

/** Whether a nav item stands for the page at `pathname`. */
export function isCurrent(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
