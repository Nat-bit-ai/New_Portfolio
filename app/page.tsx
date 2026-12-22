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

export default function Home() {
  return (
    <>
      <Nav />
      <main>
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
