import SiteShell from "@/components/SiteShell";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Education from "@/components/sections/Education";
import Skills from "@/components/sections/Skills";
import Research from "@/components/sections/Research";
import Projects from "@/components/sections/Projects";
import Publications from "@/components/sections/Publications";
import Achievements from "@/components/sections/Achievements";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import type { TabId } from "@/lib/content";

export default function Home() {
  const panels: Record<TabId, React.ReactNode> = {
    home: (
      <>
        <Hero />
        <About />
      </>
    ),
    education: <Education />,
    skills: <Skills />,
    research: (
      <>
        <Research />
        <Publications />
      </>
    ),
    projects: <Projects />,
    achievements: (
      <>
        <Achievements />
        <Experience />
      </>
    ),
    contact: <Contact />,
  };

  return (
    <SiteShell panels={panels}>
      <Footer />
      <Chatbot />
    </SiteShell>
  );
}
