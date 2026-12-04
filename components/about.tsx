import { Award, GraduationCap, Languages, Users } from "lucide-react";
import type { ReactNode } from "react";

import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/content/dictionary";
import {
  activities,
  education,
  languages,
  profile,
  scrumRoles,
} from "@/content/profile";
import type { Locale } from "@/content/types";

function Block({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border bg-card p-5">
      <h3 className="flex items-center gap-2 text-sm font-semibold">
        <span className="text-brand [&_svg]:size-4" aria-hidden="true">
          {icon}
        </span>
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function About({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="sobre-title" id="sobre" className="border-b">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <SectionHeading
          id="sobre-title"
          eyebrow={dict.about.eyebrow}
          title={dict.about.title}
        />

        <div className="max-w-3xl space-y-4 text-pretty text-muted-foreground">
          {profile.about.map((p) => (
            <p key={p.pt}>{p[locale]}</p>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Block icon={<GraduationCap />} title={dict.about.education}>
            <ol className="space-y-4">
              {education.map((e) => (
                <li key={e.school}>
                  <p className="font-medium">{e.course[locale]}</p>
                  <p className="text-sm text-muted-foreground">{e.school}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {e.period[locale]}
                  </p>
                </li>
              ))}
            </ol>
          </Block>

          <Block icon={<Users />} title={dict.about.agile}>
            <ul className="divide-y">
              {scrumRoles.map((r) => (
                <li
                  key={r.role.pt}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 py-2 first:pt-0 last:pb-0"
                >
                  <span className="font-medium">{r.role[locale]}</span>
                  <span className="text-sm text-muted-foreground">
                    {r.where[locale]}
                  </span>
                </li>
              ))}
            </ul>
          </Block>

          <Block icon={<Award />} title={dict.about.activities}>
            <ul className="space-y-4">
              {activities.map((a) => (
                <li key={a.title.pt}>
                  <p className="font-medium">{a.title[locale]}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {a.period[locale]}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {a.description[locale]}
                  </p>
                </li>
              ))}
            </ul>
          </Block>

          <Block icon={<Languages />} title={dict.about.languages}>
            <ul className="space-y-2">
              {languages.map((l) => (
                <li key={l.name.pt} className="flex justify-between gap-4">
                  <span className="font-medium">{l.name[locale]}</span>
                  <span className="font-mono text-sm text-muted-foreground">
                    {l.level[locale]}
                  </span>
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </div>
    </section>
  );
}
