import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer>
      <span className="fl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/footer-logo.png" alt="" width={30} height={30} />© 2026{" "}
        {siteConfig.name}
      </span>
      <span>{siteConfig.location}</span>
    </footer>
  );
}
