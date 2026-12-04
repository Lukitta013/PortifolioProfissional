import { Mail } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { CopyEmailButton } from "@/components/copy-email-button";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/content/dictionary";
import { profile } from "@/content/profile";
import type { Locale } from "@/content/types";

export function Contact({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const d = dict.contact;

  return (
    <section aria-labelledby="contato-title" id="contato">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <SectionHeading
          id="contato-title"
          eyebrow={d.eyebrow}
          title={d.title}
          subtitle={d.subtitle}
        />

        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="space-y-6">
            <div className="rounded-lg border bg-card p-5">
              <p className="flex items-center gap-2 font-mono text-sm break-all">
                <Mail
                  className="size-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${profile.email}`}
                  className="underline-offset-4 hover:underline"
                >
                  {profile.email}
                </a>
              </p>
              <div className="mt-4">
                <CopyEmailButton
                  email={profile.email}
                  label={d.copyEmail}
                  copiedLabel={d.copied}
                  failedLabel={d.copyFailed}
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon className="size-4" />
                  LinkedIn
                </a>
              </Button>
              <Button asChild variant="outline">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon className="size-4" />
                  GitHub
                </a>
              </Button>
            </div>
          </div>

          <div className="rounded-lg border bg-card p-5 sm:p-6">
            <ContactForm locale={locale} dict={d} />
          </div>
        </div>
      </div>
    </section>
  );
}
