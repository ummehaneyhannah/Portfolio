import { Code2, Brain, Languages, Rocket, Database, Wrench, Trophy } from "lucide-react";
import { datathonSkills, links, skills } from "@/lib/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const icons: Record<string, React.ReactNode> = {
  Programming: <Code2 className="h-5 w-5" aria-hidden="true" />,
  "Machine Learning & Deep Learning": <Brain className="h-5 w-5" aria-hidden="true" />,
  "NLP & Speech": <Languages className="h-5 w-5" aria-hidden="true" />,
  "Deployment & Web": <Rocket className="h-5 w-5" aria-hidden="true" />,
  Database: <Database className="h-5 w-5" aria-hidden="true" />,
  Tools: <Wrench className="h-5 w-5" aria-hidden="true" />,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Technical skills" title="Tools and technologies" subtitle="Technologies I have worked with, grouped by area." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s.category} delay={(i % 3) * 0.06}>
              <div className="card h-full p-6 hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex items-center gap-3 text-navy-800">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-50">{icons[s.category]}</span>
                  <h3 className="font-display text-base font-semibold">{s.category}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <li key={it} className="chip">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <div className="card flex flex-col gap-4 bg-navy-900 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="flex items-center gap-2 font-display text-lg font-semibold">
                <Trophy className="h-5 w-5 text-accent" aria-hidden="true" /> Datathon skills
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-navy-100">
                {datathonSkills.map((d) => (
                  <li key={d}>• {d}</li>
                ))}
              </ul>
            </div>
            <a href={links.kaggle} target="_blank" rel="noopener noreferrer" className="btn bg-accent text-white hover:bg-accent-dark">
              View Kaggle profile
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
