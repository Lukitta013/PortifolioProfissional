import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import type { Dictionary } from "@/content/dictionary";
import { skillGroups } from "@/content/profile";
import { projects } from "@/content/projects";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";

/** Projetos cuja stack contém a habilidade (ex.: "PHP (básico)" casa com "PHP"). */
function projectsUsing(skill: string, locale: Locale) {
  const key = skill.split(" (")[0];
  return projects
    .filter((p) => p.stack.includes(key))
    .map((p) => p.title[locale]);
}

export function Skills({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const d = dict.skills;

  return (
    <section
      aria-labelledby="habilidades-title"
      id="habilidades"
      className="border-b"
    >
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <SectionHeading
          id="habilidades-title"
          eyebrow={d.eyebrow}
          title={d.title}
          subtitle={d.subtitle}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.id} className="rounded-lg border bg-card p-5">
              <h3 className="text-sm font-semibold">{group.title[locale]}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => {
                  const label = tr(item, locale);
                  const used = projectsUsing(tr(item, "pt"), locale);
                  return (
                    <li key={label}>
                      <Badge
                        variant={used.length ? "accent" : "outline"}
                        title={
                          used.length
                            ? `${d.usedIn}: ${used.join(", ")}`
                            : undefined
                        }
                      >
                        {label}
                        {used.length > 0 && (
                          <span className="sr-only">
                            {` (${d.usedIn}: ${used.join(", ")})`}
                          </span>
                        )}
                      </Badge>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
