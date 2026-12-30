import { cacheLife } from "next/cache";

import { buttonVariants } from "@/components/ui/button";

interface Link {
  label: string;
  href: string;
}

interface Props {
  name: string;
  contact: { eyebrow: string; title: string; body: string; cta: string };
  contactHref: string;
  social: readonly Link[];
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

/** The contact block and the small print at the foot of every page. */
export function SiteFooter({ name, contact, contactHref, social }: Props) {
  const links: Link[] = [...social, { label: "llms.txt", href: "/llms.txt" }];

  return (
    <footer className="flex flex-col gap-12 border-t pt-16">
      <section
        aria-labelledby="contact-title"
        className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center"
      >
        <p className="text-[13px] font-medium tracking-wide text-primary uppercase">{contact.eyebrow}</p>
        <h2 id="contact-title" className="text-2xl font-semibold tracking-tight sm:text-[28px]">
          {contact.title}
        </h2>
        <p className="text-lg text-muted-foreground">{contact.body}</p>
        <a href={contactHref} className={buttonVariants({ size: "lg", className: "mt-2 h-11 px-5 text-[15px]" })}>
          {contact.cta}
        </a>
      </section>
      <div className="flex flex-col gap-3 border-t pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <CopyrightYear /> {name}
        </p>
        <p className="flex flex-wrap items-center gap-x-2">
          {links.map((link, index) => (
            <span key={link.href} className="flex items-center gap-x-2">
              {index > 0 && <span aria-hidden>·</span>}
              <a href={link.href} className="hover:text-foreground hover:underline">
                {link.label}
              </a>
            </span>
          ))}
          <span aria-hidden>·</span>
          <code>/api/mcp</code>
        </p>
      </div>
    </footer>
  );
}
