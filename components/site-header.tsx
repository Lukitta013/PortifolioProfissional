"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/types";
import { homePath } from "@/lib/i18n";

export function SiteHeader({
  locale,
  dict,
  name,
}: {
  locale: Locale;
  dict: Dictionary;
  name: string;
}) {
  const [open, setOpen] = useState(false);
  const other: Locale = locale === "pt" ? "en" : "pt";
  const links = [
    ["#sobre", dict.nav.about],
    ["#projetos", dict.nav.projects],
    ["#habilidades", dict.nav.skills],
    ["#contato", dict.nav.contact],
  ] as const;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={homePath(locale)}
          className="rounded-sm font-mono text-sm font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {name}
          <span className="text-brand">_</span>
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map(([href, label]) => (
              <li key={href}>
                <Button asChild variant="ghost" size="sm">
                  <a href={href}>{label}</a>
                </Button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" size="sm" className="font-mono">
            <Link
              href={homePath(other)}
              hrefLang={other === "pt" ? "pt-BR" : "en"}
              lang={other === "pt" ? "pt-BR" : "en"}
              aria-label={dict.language.switchTo}
              title={dict.language.switchTo}
            >
              {dict.language.short}
            </Link>
          </Button>
          <ThemeToggle label={dict.theme.toggle} />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? dict.nav.closeMenu : dict.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Principal"
          className="border-t md:hidden"
        >
          <ul className="mx-auto flex max-w-5xl flex-col px-4 py-2">
            {links.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-3 text-sm font-medium hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
