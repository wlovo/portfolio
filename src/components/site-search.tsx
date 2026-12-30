"use client";

import { ArrowUpRightIcon, BriefcaseIcon, FileTextIcon, FolderIcon, SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

interface SearchEntry {
  label: string;
  href: string;
  /** Extra words that should find this entry, such as tags. */
  keywords?: readonly string[];
}

export interface SearchGroups {
  pages: readonly SearchEntry[];
  projects: readonly SearchEntry[];
  experience: readonly SearchEntry[];
  earlier: readonly SearchEntry[];
}

const subscribeNothing = () => () => undefined;
const isApple = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/** The header's Search button and the Ctrl K (⌘K on a Mac) palette over pages, projects and experience. */
export function SiteSearch({ groups }: { groups: SearchGroups }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const apple = useSyncExternalStore(subscribeNothing, isApple, () => false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const go = (href: string) => {
    setOpen(false);
    if (href.startsWith("/")) router.push(href);
    else window.location.assign(href);
  };

  const sections = [
    { heading: "Pages", Icon: FileTextIcon, entries: groups.pages },
    { heading: "Projects", Icon: FolderIcon, entries: groups.projects },
    { heading: "Experience", Icon: BriefcaseIcon, entries: groups.experience },
    { heading: "Earlier projects", Icon: ArrowUpRightIcon, entries: groups.earlier },
  ];

  return (
    <>
      <Button
        variant="outline"
        className="hidden h-9 gap-2 pr-1.5 pl-3 font-normal text-muted-foreground md:inline-flex"
        aria-label="Search the site"
        aria-keyshortcuts={apple ? "Meta+K" : "Control+K"}
        onClick={() => {
          setOpen(true);
        }}
      >
        <SearchIcon data-icon="inline-start" />
        Search
        <KbdGroup className="ml-4">
          <Kbd>{apple ? "⌘" : "Ctrl"}</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search the site"
        description="Find a page, project or job"
      >
        <Command>
          <CommandInput placeholder="Search pages, projects and experience" />
          <CommandList>
            <CommandEmpty>Nothing matches that.</CommandEmpty>
            {sections.map(({ heading, Icon, entries }) =>
              entries.length > 0 ? (
                <CommandGroup key={heading} heading={heading}>
                  {entries.map((entry) => (
                    <CommandItem
                      key={`${heading}-${entry.href}-${entry.label}`}
                      value={`${heading} ${entry.label}`}
                      keywords={[...(entry.keywords ?? [])]}
                      onSelect={() => {
                        go(entry.href);
                      }}
                    >
                      <Icon />
                      {entry.label}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ) : null,
            )}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
