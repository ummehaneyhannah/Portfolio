import { about, careerObjective, researchInterests } from "@/lib/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { Target } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-page">
        <SectionHeading eyebrow="About me" title="Research-driven, build-oriented" />
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal className="space-y-5 text-base leading-relaxed text-slate-700">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="card border-l-4 border-l-accent p-5">
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-navy-800">
                <Target className="h-4 w-4 text-accent-dark" aria-hidden="true" /> Career objective
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{careerObjective}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card p-6">
              <h3 className="font-display text-lg font-semibold text-navy-900">Research interests</h3>
              <ul className="mt-4 space-y-3">
                {researchInterests.map((r) => (
                  <li key={r} className="flex items-center gap-3 text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
