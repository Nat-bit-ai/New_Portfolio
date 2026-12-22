import { siteConfig } from "@/data/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Nav() {
  return (
    <header>
      <a className="logo" href="#top" aria-label={`${siteConfig.name}, home`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.png" alt="" width={46} height={46} />
        <span>{siteConfig.firstName}</span>
      </a>
      <nav>
        {siteConfig.navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
        <ThemeToggle />
        <a className="btn" data-mag="" href="#contact">
          Hire me
        </a>
      </nav>
    </header>
  );
}
