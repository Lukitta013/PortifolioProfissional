"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function CopyEmailButton({
  email,
  label,
  copiedLabel,
  failedLabel,
}: {
  email: string;
  label: string;
  copiedLabel: string;
  failedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast.success(copiedLabel, { description: email });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(failedLabel);
    }
  }

  return (
    <Button onClick={copy} size="lg" aria-live="polite">
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      {copied ? copiedLabel : label}
    </Button>
  );
}
