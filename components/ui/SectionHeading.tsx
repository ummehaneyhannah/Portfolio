import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">{eyebrow}</p>
      <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">{title}</h2>
      <div className="mt-4 h-1 w-12 rounded-full bg-accent" />
      {subtitle && <p className="mt-4 text-base leading-relaxed text-slate-600">{subtitle}</p>}
    </Reveal>
  );
}
