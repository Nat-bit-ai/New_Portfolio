import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { MarqueeBand } from "@/components/MarqueeBand";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <MarqueeBand />
        <Work />
      </main>
    </>
  );
}
