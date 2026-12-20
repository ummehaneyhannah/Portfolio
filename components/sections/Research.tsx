import { research, researchInterests } from "@/lib/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import StatusBadge from "../ui/StatusBadge";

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
              <article className="card p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge status={r.status} />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{r.kind}</span>
                  {r.venue && <span className="text-sm font-medium text-navy-700">{r.venue}</span>}
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-navy-900">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{r.summary}</p>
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
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
