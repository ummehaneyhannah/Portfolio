import { GraduationCap } from "lucide-react";
import { education } from "@/lib/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="section bg-navy-50/60">
      <div className="container-page">
        <SectionHeading eyebrow="Education" title="Academic background" />
        <ol className="relative space-y-6 border-l-2 border-navy-100 pl-8">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.06}>
              <li className="relative">
                <span className="absolute -left-[2.6rem] top-5 flex h-6 w-6 items-center justify-center rounded-full bg-navy-800 text-white ring-4 ring-navy-50">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="card p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-navy-900">{e.degree}</h3>
                    <span className="text-sm font-medium text-slate-500">{e.period}</span>
                  </div>
                  <p className="mt-1 text-slate-700">{e.institution}</p>
                  {"department" in e && e.department && <p className="text-sm text-slate-500">{e.department}</p>}
                  <p className="mt-3 inline-flex rounded-md bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-dark">{e.result}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
