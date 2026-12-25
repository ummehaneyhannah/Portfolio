import { experience } from "@/lib/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section bg-navy-50/60">
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title="Research & leadership experience"
          subtitle="Academic research, club and society roles."
        />
        <ol className="space-y-5">
          {experience.map((x, i) => (
            <Reveal key={x.role + x.org} delay={i * 0.05}>
              <li className="card grid gap-2 p-6 sm:grid-cols-[1fr_auto] sm:gap-6">
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy-900">{x.role}</h3>
                  <p className="text-sm font-medium text-navy-600">{x.org}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{x.detail}</p>
                </div>
                <p className="text-sm font-semibold text-slate-500 sm:text-right">{x.period}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
