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
  // the last word picks up the accent colour
  const i = title.lastIndexOf(" ");
  const head = i > 0 ? title.slice(0, i) : "";
  const tail = i > 0 ? title.slice(i + 1) : title;

  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
        {head && <>{head} </>}
        <span className="text-accent-dark">{tail}</span>
      </h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-slate-600">{subtitle}</p>}
    </Reveal>
  );
}
