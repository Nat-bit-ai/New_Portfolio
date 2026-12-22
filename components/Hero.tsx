import { heroContent, siteConfig } from "@/data/site";
import { HoldToConfirmButton } from "@/components/HoldToConfirmButton";

export function Hero() {
  return (
    <div className="first">
      <div className="hero">
        <div className="hl">
          <small>
            <span className="dot" />
            {heroContent.badge}
          </small>
          <h1 className="dsp">
            <span className="sp" data-hero="">
              {heroContent.firstName}
            </span>
            <span className="sp ol" data-hero="" data-b="350">
              {heroContent.lastName}
            </span>
          </h1>
          <p className="lead">{heroContent.lead}</p>
          <div className="cta">
            <a className="btn" data-mag="" href={heroContent.primaryCta.href}>
              {heroContent.primaryCta.label}
            </a>
            <HoldToConfirmButton
              href={heroContent.cvCta.href}
              fileName={siteConfig.cvFileName}
              label={heroContent.cvCta.label}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
