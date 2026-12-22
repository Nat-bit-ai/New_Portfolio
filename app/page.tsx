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

export default function Home() {
  return (
    <>
      <Nav />
      <main>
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
    </>
  );
}
