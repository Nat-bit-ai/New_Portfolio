"use client";

import Image from "next/image";
import { siteConfig } from "@/data/site";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#070b14]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1090px] items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          aria-label={`${siteConfig.name}, home`}
          className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-[var(--ink)]"
        >
          <Image
            src="/images/logo.png"
            alt={`${siteConfig.name} logo`}
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
            priority
          />
          <span>{siteConfig.firstName}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-[15px] md:flex"
        >
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[var(--mut)] transition-colors hover:text-[var(--ink)]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex min-h-[42px] items-center rounded-full bg-[var(--a)] px-6 font-semibold text-[#04101a] transition hover:bg-white hover:shadow-[0_10px_32px_-8px_rgba(70,200,255,0.7)]"
          >
            Hire me
          </a>
        </nav>
      </div>
    </header>
  );
}
