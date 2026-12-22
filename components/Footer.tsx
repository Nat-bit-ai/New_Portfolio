import Image from "next/image";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer border-t border-[var(--line)] bg-[var(--bg)] px-5 py-6 text-sm text-[var(--mut)] sm:px-8">
      <div className="mx-auto flex max-w-[1090px] flex-wrap items-center justify-between gap-3">
        <span className="fl-left inline-flex items-center gap-2.5">
          <Image
            src="/images/logo.png"
            alt={`${siteConfig.name} logo`}
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
          <span>
            {siteConfig.name} · {siteConfig.location}
          </span>
        </span>
        <span className="fl-right">Built with Next.js &amp; Tailwind CSS</span>
      </div>
    </footer>
  );
}
