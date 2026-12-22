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
import { Reveal } from "@/components/Reveal";
import { BackToTop } from "@/components/BackToTop";
import { MotionEffects } from "@/components/MotionEffects";

export default function Home() {
  return (
    <>
      <MotionEffects />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--a)] focus:px-5 focus:py-2.5 focus:font-semibold focus:text-[#04101a]"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main-content">
        <Hero />
        <Reveal>
          <About />
        </Reveal>
        <MarqueeBand />
        <Reveal>
          <Work />
        </Reveal>
        <Reveal>
          <Journey />
        </Reveal>
        <Reveal>
          <Education />
        </Reveal>
        <Reveal>
          <Toolbox />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
