"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header sticky top-0 z-50 bg-[#070b14]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1090px] items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          aria-label={`${siteConfig.name}, home`}
          onClick={closeMenu}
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
              <span className="roll">
                <span>{item.label}</span>
                <span aria-hidden="true">{item.label}</span>
              </span>
            </a>
          ))}
          <a
            href="#contact"
            data-mag
            className="mag-btn inline-flex min-h-[42px] items-center rounded-full bg-[var(--a)] px-6 font-semibold text-[#04101a] transition hover:bg-white hover:shadow-[0_10px_32px_-8px_rgba(70,200,255,0.7)]"
          >
            Hire me
          </a>
        </nav>

        <div className="flex items-center gap-2.5 md:hidden">
          <a
            href="#contact"
            data-mag
            onClick={closeMenu}
            className="mag-btn inline-flex min-h-[38px] items-center rounded-full bg-[var(--a)] px-4 text-sm font-semibold text-[#04101a] transition hover:bg-white"
          >
            Hire me
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] transition hover:border-[var(--a)]"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-[var(--line)] bg-[#070b14]/95 px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="block rounded-xl px-3 py-2.5 text-base font-medium text-[var(--mut)] transition hover:bg-[var(--card)] hover:text-[var(--ink)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
