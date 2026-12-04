"use client";

import { Loader2, Send } from "lucide-react";
import Script from "next/script";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/types";
import { contactSchema } from "@/lib/contact-schema";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type Field = "name" | "email" | "message";

export function ContactForm({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary["contact"];
}) {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const parsed = contactSchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
      website: data.get("website") ?? "",
      turnstileToken: data.get("cf-turnstile-response") ?? undefined,
    });

    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as Field;
        if (field in dict.validation) next[field] = dict.validation[field];
      }
      setErrors(next);
      toast.error(dict.form.invalid);
      return;
    }

    setErrors({});
    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, locale }),
      });
      if (res.ok) {
        toast.success(dict.form.success);
        form.reset();
        window.turnstile?.reset();
      } else {
        toast.error(
          res.status === 429 ? dict.form.rateLimited : dict.form.error,
        );
      }
    } catch {
      toast.error(dict.form.error);
    } finally {
      setPending(false);
    }
  }

  const field = (name: Field) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const errorText = (name: Field) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="text-sm text-destructive">
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">{dict.form.name}</Label>
          <Input
            {...field("name")}
            autoComplete="name"
            maxLength={80}
            required
          />
          {errorText("name")}
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email">{dict.form.email}</Label>
          <Input
            {...field("email")}
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
          {errorText("email")}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-message">{dict.form.message}</Label>
        <Textarea {...field("message")} rows={5} maxLength={2000} required />
        {errorText("message")}
      </div>

      {/* Honeypot invisível para humanos */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 overflow-hidden"
      >
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {siteKey && (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js"
            strategy="lazyOnload"
          />
          <div
            className="cf-turnstile"
            data-sitekey={siteKey}
            data-size="flexible"
            data-appearance="interaction-only"
          />
        </>
      )}

      <Button type="submit" size="lg" disabled={pending}>
        {pending ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          <Send aria-hidden="true" />
        )}
        {pending ? dict.form.sending : dict.form.send}
      </Button>
    </form>
  );
}

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}
