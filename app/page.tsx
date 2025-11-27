import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";
import { Footer } from "@/components/sections/Footer";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <TechStack />
      <About />
      <Education />
      <Projects />
      <Footer />
    </main>
  );
}