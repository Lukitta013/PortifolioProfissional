import { ArrowDown, Download, MapPin } from "lucide-react";
import Image from "next/image";

import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/content/dictionary";
import { profile } from "@/content/profile";
import type { Locale } from "@/content/types";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="hero-title" className="border-b">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-[1fr_auto] md:items-center">
        <div className="order-2 md:order-1">
          <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
            {dict.hero.available}
          </p>
          <p className="mt-6 text-muted-foreground">{dict.hero.greeting}</p>
          <h1
            id="hero-title"
            className="mt-1 text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            {profile.name}
          </h1>
          <p className="mt-3 text-lg font-medium">{profile.headline[locale]}</p>
          <p className="mt-4 max-w-2xl text-muted-foreground text-pretty">
            {profile.summary[locale]}
          </p>
          <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <MapPin className="size-3.5" aria-hidden="true" />
            {profile.location[locale]}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#projetos">
                {dict.hero.viewProjects}
                <ArrowDown aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={profile.cv} download="Curriculo_Lucas_Inacio.pdf">
                <Download aria-hidden="true" />
                {dict.hero.downloadCv}
              </a>
            </Button>
            <Button asChild size="icon" variant="outline" className="size-10">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <GitHubIcon className="size-4" />
              </a>
            </Button>
            <Button asChild size="icon" variant="outline" className="size-10">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="size-4" />
              </a>
            </Button>
          </div>
          <a
            href={profile.cv}
            target="_blank"
            rel="noopener"
            className="mt-3 inline-block text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            {dict.hero.viewCv}
          </a>
        </div>

        <div className="order-1 md:order-2">
          <Image
            src={profile.photo}
            alt={profile.photoAlt[locale]}
            width={224}
            height={224}
            priority
            className="size-36 rounded-full border-4 border-background object-cover object-top shadow-sm ring-1 ring-border sm:size-44 md:size-56"
          />
        </div>
      </div>
    </section>
  );
}
