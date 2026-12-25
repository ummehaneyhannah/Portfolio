import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ProjectVisual from "../ui/ProjectVisual";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Projects" title="Software projects" subtitle="End-to-end AI and NLP systems, from experimentation to a working demo." />

        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="card flex h-full flex-col border-t-4 border-t-accent p-7 hover:-translate-y-1 hover:shadow-lg">
                <ProjectVisual item={p} />
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-accent-dark">Featured · {p.tagline}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-navy-900">{p.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-slate-600">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={l.kind === "demo" ? "btn-primary" : "btn-outline"}
                    >
                      {l.kind === "demo" ? <ExternalLink className="h-4 w-4" aria-hidden="true" /> : <Github className="h-4 w-4" aria-hidden="true" />}
                      {l.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {others.length > 0 && (
          <div className="mt-6 grid gap-6">
            {others.map((p) => (
              <Reveal key={p.title}>
                <article className="card grid gap-5 p-6 sm:grid-cols-[minmax(0,260px)_1fr] sm:items-center">
                  <ProjectVisual item={p} />
                  <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{p.tagline}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-navy-900">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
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
        )}
      </div>
    </section>
  );
}
