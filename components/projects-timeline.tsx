import { ExternalLink } from "lucide-react";

import { GitHubIcon } from "@/components/icons";
import { ProjectGallery } from "@/components/project-gallery";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/content/dictionary";
import { projects } from "@/content/projects";
import type { Locale } from "@/content/types";

export function ProjectsTimeline({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const d = dict.projects;

  return (
    <section
      aria-labelledby="projetos-title"
      id="projetos"
      className="border-b"
    >
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <SectionHeading
          id="projetos-title"
          eyebrow={d.eyebrow}
          title={d.title}
          subtitle={d.subtitle}
        />

        <ol className="relative space-y-12 border-l pl-6 sm:pl-10">
          {projects.map((p) => (
            <li key={p.slug} id={p.slug} className="relative scroll-mt-24">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[calc(1.5rem+5px)] size-2.5 rounded-full bg-brand ring-4 ring-background sm:-left-[calc(2.5rem+5px)]"
              />
              <article
                aria-labelledby={`${p.slug}-title`}
                className="rounded-lg border bg-card p-5 sm:p-6"
              >
                <p className="font-mono text-xs text-muted-foreground">
                  {p.period[locale]}
                </p>
                <h3
                  id={`${p.slug}-title`}
                  className="mt-1 text-xl font-semibold tracking-tight"
                >
                  {p.title[locale]}
                </h3>

                <div className="mt-5 grid gap-6 lg:grid-cols-2">
                  <div className="space-y-5 text-sm">
                    <div>
                      <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-brand">
                        {d.context}
                      </h4>
                      <p className="mt-2 text-muted-foreground">
                        {p.context[locale]}
                      </p>
                      <p className="mt-2 text-muted-foreground">
                        {p.problem[locale]}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-brand">
                        {d.solution}
                      </h4>
                      <p className="mt-2 text-muted-foreground">
                        {p.solution[locale]}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-brand">
                        {d.role}
                      </h4>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-muted-foreground marker:text-brand">
                        {p.role.map((r) => (
                          <li key={r.pt}>{r[locale]}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-brand">
                        {d.stack}
                      </h4>
                      <ul
                        className="mt-2 flex flex-wrap gap-1.5"
                        aria-label={d.stack}
                      >
                        {p.stack.map((s) => (
                          <li key={s}>
                            <Badge variant="secondary">{s}</Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitHubIcon className="size-4" />
                        {d.repo}
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    </Button>
                  </div>

                  <ProjectGallery
                    title={p.title[locale]}
                    screenshots={p.screenshots}
                    locale={locale}
                    labels={d}
                  />
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
