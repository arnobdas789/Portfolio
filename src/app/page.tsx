import Hero from "@/components/Hero";
import About from "@/components/About";
import Statistics from "@/components/Statistics";
import Research from "@/components/Research";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="space-y-12">
      <Hero />
      <About />
      <Statistics />
      <Research />
      <Projects />
      <Skills />
      <Timeline />
      <Contact />
    </div>
  );
}
