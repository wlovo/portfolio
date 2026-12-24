import { site } from "@/lib/content";

/** Download link for the résumé. Renders nothing until `resume` is set in site.json. */
export function ResumeLink({ className = "text-accent underline" }: { className?: string }) {
  if (!site.resume) return null;
  return (
    <a href={site.resume.href} download className={className}>
      Résumé (PDF, updated {site.resume.updated})
    </a>
  );
}
