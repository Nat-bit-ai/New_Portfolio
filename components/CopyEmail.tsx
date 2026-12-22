"use client";

import { useEffect, useState } from "react";

interface CopyEmailProps {
  email: string;
}

export function CopyEmail({ email }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-[var(--a)] px-7 font-semibold text-[#04101a] transition hover:bg-white hover:shadow-[0_10px_40px_-8px_rgba(70,200,255,0.7)]"
    >
      {copied ? "Copied!" : "Copy email"}
    </button>
  );
}
