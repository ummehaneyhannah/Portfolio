import { research, researchInterests } from "@/lib/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import StatusBadge from "../ui/StatusBadge";
import ResearchVisual from "../ui/ResearchVisual";

export default function Research() {
  return (
    <section id="research" className="section bg-navy-50/60">
      <div className="container-page">
        <SectionHeading
          eyebrow="Research"
          title="Research experience & interests"
          subtitle="Work in Bangla NLP, speech and explainable machine learning for cyber security."
        />

        <Reveal className="mb-10 flex flex-wrap gap-2">
          {researchInterests.map((r) => (
            <span key={r} className="rounded-full bg-navy-800 px-4 py-1.5 text-sm font-medium text-white">
              {r}
            </span>
          ))}
        </Reveal>

        <div className="space-y-6">
          {research.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <article className="card grid gap-5 p-4 sm:p-5 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-8 md:p-6">
                <ResearchVisual item={r} />
                <div className="flex flex-col justify-center py-1 md:py-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge status={r.status} />
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{r.kind}</span>
                    {r.venue && <span className="text-sm font-medium text-navy-700">{r.venue}</span>}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-navy-900 sm:text-xl">{r.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{r.summary}</p>
                  {r.highlight && (
                    <p className="mt-4 rounded-lg bg-accent-soft px-4 py-2.5 text-sm font-semibold text-accent-dark">{r.highlight}</p>
                  )}
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {r.tech.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
