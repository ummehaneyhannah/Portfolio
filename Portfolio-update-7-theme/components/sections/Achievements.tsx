import { Award, BadgeCheck, Users } from "lucide-react";
import { achievements, certificates, extracurricular } from "@/lib/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Achievements" title="Competitions, certificates & activities" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal>
            <div className="card h-full p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-navy-900">
                <Award className="h-5 w-5 text-accent-dark" aria-hidden="true" /> Hackathons & datathons
              </h3>
              <ul className="mt-4 space-y-4">
                {achievements.map((a) => (
                  <li key={a.title}>
                    <p className="font-medium text-navy-800">{a.title}</p>
                    <p className="text-sm text-slate-600">{a.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card h-full p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-navy-900">
                <BadgeCheck className="h-5 w-5 text-accent-dark" aria-hidden="true" /> Certificates
              </h3>
              <ul className="mt-4 space-y-4">
                {certificates.map((c) => (
                  <li key={c.title}>
                    <p className="font-medium text-navy-800">{c.title}</p>
                    <p className="text-sm text-slate-600">
                      {c.issuer} · {c.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="card h-full p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-navy-900">
                <Users className="h-5 w-5 text-accent-dark" aria-hidden="true" /> Extracurricular activities
              </h3>
              <ul className="mt-4 space-y-4">
                {extracurricular.map((x) => (
                  <li key={x.org}>
                    <p className="font-medium text-navy-800">{x.role}</p>
                    <p className="text-sm text-slate-600">
                      {x.org} · {x.period}
                    </p>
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
