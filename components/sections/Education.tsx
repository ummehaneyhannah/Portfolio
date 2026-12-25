import Image from "next/image";
import { ExternalLink, Landmark, School, Star } from "lucide-react";
import { education } from "@/lib/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import TiltCard from "../ui/TiltCard";
import PhotoFade from "../ui/PhotoFade";

export default function Education() {
  // oldest to newest, so the university degree lands last (and is highlighted)
  const items = [...education].reverse();

  return (
    <section id="education" className="section bg-navy-50/60">
      <div className="container-page">
        <SectionHeading eyebrow="Education" title="Academic background" />
        <ol className="grid gap-6 md:grid-cols-3 md:items-stretch">
          {items.map((e, i) => {
            const featured = e.kind === "university";
            const Icon = featured ? Landmark : School;
            return (
              <li key={e.degree} className="[perspective:900px]">
                <Reveal delay={i * 0.08} className="h-full">
                  <TiltCard driftDelay={i * 0.9} className="h-full">
                    <article
                      className={`card flex h-full flex-col items-center overflow-hidden text-center ${
                        featured ? "border-accent/50 shadow-lg ring-1 ring-accent/20" : ""
                      }`}
                    >
                      {e.photos && e.photos.length > 0 && <PhotoFade photos={e.photos} alt={`${e.institution} campus`} />}
                      <div className="px-7 pb-7 flex w-full flex-1 flex-col items-center">
                      <div className={`flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white shadow-card ${e.photos?.length ? "-mt-12 relative" : "mt-7"}`}>
                        {e.logo ? (
                          <Image src={e.logo} alt={`${e.institution} logo`} width={96} height={96} className="h-full w-full object-contain p-2" />
                        ) : (
                          <Icon className="h-10 w-10 text-navy-700" aria-hidden="true" />
                        )}
                      </div>

                      <span className="mt-5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-dark">
                        {e.level}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-navy-900">{e.institution}</h3>
                      {e.department && <p className="mt-1 text-xs leading-snug text-slate-500">{e.department}</p>}
                      <p className="mt-2 text-sm font-medium text-slate-500">{e.period}</p>

                      <p
                        className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold ${
                          featured ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-800" : "bg-navy-50 text-navy-800"
                        }`}
                      >
                        <Star className="h-3.5 w-3.5" aria-hidden="true" /> {e.result}
                      </p>

                      <div className="mt-auto pt-5">
                        {e.url && (
                          <a
                            href={e.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline px-4 py-2 text-xs"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> Visit website
                            <span className="sr-only"> of {e.institution} (opens in a new tab)</span>
                          </a>
                        )}
                      </div>
                      </div>
                    </article>
                  </TiltCard>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
