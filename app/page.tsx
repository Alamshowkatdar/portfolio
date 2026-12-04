import { Bento } from "@/components/Bento";
import { CommandPalette } from "@/components/CommandPalette";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Stack } from "@/components/Stack";
import { projects } from "@/lib/github";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <Bento />
        <Projects projects={projects} />
        <Stack />
        <Faq />
        <Footer />
      </main>
      <CommandPalette />
    </>
  );
}
