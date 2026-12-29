import { site } from "@/lib/content";

/** Download link for the résumé. Renders nothing until `resume` is set in site.json. */
export function ResumeLink({ className = "text-primary underline" }: { className?: string }) {
  if (!site.resume) return null;
  const note = site.resume.placeholder ? "coming soon" : site.resume.updated ? `updated ${site.resume.updated}` : null;
  return (
    <a href={site.resume.href} download className={className}>
      Résumé (PDF{note ? `, ${note}` : ""})
    </a>
  );
}
