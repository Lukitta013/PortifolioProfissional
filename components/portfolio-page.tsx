import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { ProjectsTimeline } from "@/components/projects-timeline";
import { SiteHeader } from "@/components/site-header";
import { Skills } from "@/components/skills";
import { dictionaries } from "@/content/dictionary";
import { profile } from "@/content/profile";
import type { Locale } from "@/content/types";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const dict = dictionaries[locale];

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {dict.skipToContent}
      </a>
      <SiteHeader locale={locale} dict={dict} name={profile.shortName} />
      <main id="conteudo">
        <Hero locale={locale} dict={dict} />
        <About locale={locale} dict={dict} />
        <ProjectsTimeline locale={locale} dict={dict} />
        <Skills locale={locale} dict={dict} />
        <Contact locale={locale} dict={dict} />
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>{dict.footer.built}</p>
        </div>
      </footer>
    </>
  );
}
