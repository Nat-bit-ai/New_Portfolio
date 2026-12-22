import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { MarqueeBand } from "@/components/MarqueeBand";
import { Work } from "@/components/Work";
import { Journey } from "@/components/Journey";
import { Education } from "@/components/Education";
import { Toolbox } from "@/components/Toolbox";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { PortfolioEffects } from "@/components/PortfolioEffects";
import { LiquidTransitions } from "@/components/LiquidTransitions";

export default function Home() {
  return (
    <>
      <canvas id="bg" aria-hidden="true" />
      <div className="prog" id="prog" />
      <div className="ring" id="ring" />
      <a className="top" id="top2" href="#top" aria-label="Back to top">
        <svg viewBox="0 0 52 52" aria-hidden="true">
          <circle className="bgc" cx="26" cy="26" r="23" />
          <circle className="pc" id="pc" cx="26" cy="26" r="23" />
        </svg>
        <span>↑</span>
      </a>
      <div className="dots">
        <a href="#top" aria-label="Top" />
        <a href="#about" aria-label="About" />
        <a href="#work" aria-label="Work" />
        <a href="#journey" aria-label="Journey" />
        <a href="#education" aria-label="Education" />
        <a href="#contact" aria-label="Contact" />
      </div>

      <canvas id="ink" aria-hidden="true" />
      <div id="card" aria-hidden="true" />
      <svg
        id="wipe"
        viewBox="0 0 300 168"
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          stroke="#d2d4d0"
          d="M95 215C55 190 5 135 -35 95C-70 55 -45 0 -5 30C40 65 85 140 150 195C200 240 215 185 175 140C140 100 75 45 95 5C115 -35 155 5 195 60C235 115 275 175 320 190C370 200 345 130 305 95C260 55 200 5 215 -30C240 -70 310 10 360 70"
        />
        <path
          stroke="#5d1bee"
          d="M335 135C300 148 250 170 190 190C110 215 -60 215 -35 170C-15 142 70 134 140 119C220 101 300 76 305 52C310 28 270 36 225 51C160 72 80 100 15 118C-45 135 -65 95 -10 72C45 50 110 34 190 22C260 12 350 -5 340 -25C325 -48 200 -5 100 15C20 30 -50 35 -40 5C-25 -30 180 -25 340 -35"
        />
      </svg>

      <Nav />

      <main id="top">
        <Hero />
        <About />
        <MarqueeBand />
        <Work />
        <Journey />
        <Education />
        <Toolbox />
        <Contact />
      </main>

      <Footer />

      <PortfolioEffects />
      <LiquidTransitions />
    </>
  );
}
