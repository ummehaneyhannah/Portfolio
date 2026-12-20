import Image from "next/image";
import { Download, Mail, MapPin } from "lucide-react";
import { profile, socials } from "@/lib/content";
import SocialIcon from "../ui/SocialIcon";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-navy-50 to-white pt-12 pb-16 dark:from-navy-900 dark:to-navy-950 sm:pt-16 sm:pb-20">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-700 ring-1 ring-navy-100">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            BSc (Engg.) CSTE · Noakhali Science and Technology University
          </p>
          <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">{profile.name}</h1>
          <p className="mt-3 text-lg font-medium uppercase tracking-[0.14em] text-accent-dark sm:text-xl">{profile.title}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-700">{profile.tagline}</p>
          <p className="mt-3 max-w-xl leading-relaxed text-slate-600">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.cvFile} download="Umme-Haney-CV.pdf" className="btn-primary">
              <Download className="h-4 w-4" aria-hidden="true" /> Download CV
            </a>
            <a href="#contact" className="btn-outline">
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} profile (opens in a new tab)`}
                title={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-navy-800 transition hover:-translate-y-0.5 hover:border-navy-300 hover:text-accent-dark hover:shadow-md"
              >
                <SocialIcon id={s.id} />
              </a>
            ))}
            <span className="ml-2 hidden items-center gap-1.5 text-sm text-slate-500 sm:inline-flex">
              <MapPin className="h-4 w-4" aria-hidden="true" /> Chittagong, Bangladesh
            </span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs lg:max-w-sm">
          <div className="relative">
            <div className="absolute -inset-3 rounded-2xl bg-navy-100" aria-hidden="true" />
            <div className="absolute -bottom-3 -right-3 h-24 w-24 rounded-xl border-2 border-accent" aria-hidden="true" />
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={822}
              height={900}
              priority
              sizes="(max-width: 1024px) 320px, 384px"
              className="relative aspect-[4/4.4] w-full rounded-xl object-cover object-top shadow-card"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
