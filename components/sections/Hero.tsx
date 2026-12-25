import Image from "next/image";
import { Download, Mail, MapPin } from "lucide-react";
import { profile, socials } from "@/lib/content";
import SocialIcon from "../ui/SocialIcon";
import Typewriter from "../ui/Typewriter";
import ParticleField from "../ui/ParticleField";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-peach-100/70 to-transparent pt-12 pb-16 dark:from-[#242b3b]/70 dark:to-transparent sm:pt-16 sm:pb-20"
    >
      <ParticleField />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-700 ring-1 ring-navy-100">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            BSc (Engg.) CSTE · Noakhali Science and Technology University
          </p>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
            {profile.name.split(" ")[0]} <span className="text-accent-dark">{profile.name.split(" ").slice(1).join(" ")}</span>
          </h1>

          <p className="sr-only">{profile.title}</p>
          <p className="mt-4 min-h-[2.75rem] text-base font-semibold uppercase tracking-[0.14em] text-accent-dark sm:min-h-[1.75rem] sm:text-lg">
            <Typewriter phrases={profile.roles} />
          </p>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">{profile.tagline}</p>
          <p className="mt-3 max-w-xl leading-relaxed text-slate-600">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.cvFile} download="Umme-Haney-CV.pdf" className="btn-primary">
              <Download className="h-4 w-4" aria-hidden="true" /> Download CV
            </a>
            <a href="#contact" className="btn-outline">
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} profile (opens in a new tab)`}
                title={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-800 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-dark hover:shadow-md"
              >
                <SocialIcon id={s.id} />
              </a>
            ))}
            <span className="ml-2 hidden items-center gap-1.5 text-sm text-slate-500 sm:inline-flex">
              <MapPin className="h-4 w-4" aria-hidden="true" /> Chittagong, Bangladesh
            </span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[17rem] sm:max-w-xs lg:max-w-sm">
          <div className="animate-float relative">
            {/* slow dashed orbit + soft glow */}
            <div className="absolute -inset-4 animate-[spin_50s_linear_infinite] rounded-full border border-dashed border-accent/50" aria-hidden="true" />
            <div className="hero-glow absolute -inset-1 rounded-full" aria-hidden="true" />
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={822}
              height={900}
              priority
              sizes="(max-width: 1024px) 288px, 384px"
              className="relative aspect-square w-full rounded-full border-4 border-white object-cover object-[50%_12%] shadow-card"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
