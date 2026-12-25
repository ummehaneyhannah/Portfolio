import { research } from "@/lib/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import StatusBadge from "../ui/StatusBadge";

export default function Publications() {
  return (
    <section id="publications" className="section bg-navy-50/60">
      <div className="container-page">
        <SectionHeading
          eyebrow="Publications"
          title="Papers & manuscripts"
          subtitle="Listed with their actual status. No work below is presented as published until it appears in the proceedings."
        />
        <Reveal>
          <ul className="card divide-y divide-slate-100 overflow-hidden">
            {research.map((r) => (
              <li key={r.title} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <p className="font-display text-base font-semibold leading-snug text-navy-900">{r.title}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {r.kind}
                    {r.venue ? ` · ${r.venue}` : ""}
                  </p>
                </div>
                <div className="shrink-0">
                  <StatusBadge status={r.status} />
                </div>
              </li>
            ))}
          </ul>
          <dl className="mt-5 grid gap-2 text-sm text-slate-600 sm:grid-cols-3">
            <div><dt className="inline font-semibold text-emerald-800 dark:text-emerald-300">Accepted</dt> — accepted for presentation/publication.</div>
            <div><dt className="inline font-semibold text-amber-800 dark:text-amber-300">Under Review</dt> — submitted, awaiting decision.</div>
            <div><dt className="inline font-semibold text-sky-800 dark:text-sky-300">Ongoing</dt> — research still in progress.</div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
