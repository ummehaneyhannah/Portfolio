import Image from "next/image";
import type { ResearchItem } from "@/lib/content";

/**
 * Picture panel shown beside each research item.
 * - If the item has a real `image` (a figure from the paper), that is shown.
 * - Otherwise an animated method diagram is drawn. Every label in these diagrams
 *   comes from the CV description of that work; no results or numbers are invented.
 */

const box = "fill-white stroke-navy-200 dark:fill-[#242b3b] dark:stroke-[#46526e]";
const boxAccent = "fill-accent-soft stroke-accent dark:fill-[#1f3a44] dark:stroke-teal-400";
const label = "fill-navy-800 dark:fill-slate-100";
const sub = "fill-slate-500 dark:fill-slate-400";
const line = "flow fill-none stroke-accent dark:stroke-teal-400";

function T({ x, y, children, size = 10, cls = label, weight = 600 }: { x: number; y: number; children: React.ReactNode; size?: number; cls?: string; weight?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={weight} className={cls} style={{ fontFamily: "inherit" }}>
      {children}
    </text>
  );
}

function Dialect() {
  const dialects = ["Speech audio", "Acoustic features", "Embeddings", "Classifier"];
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label="Diagram: regional Bangla speech recordings feed a dialect classification model" className="h-full w-full">
      {dialects.map((d, i) => {
        const y = 20 + i * 44;
        return (
          <g key={d}>
            <rect x="10" y={y} width="104" height="30" rx="9" className={box} />
            <T x={62} y={y + 19} size={11}>{d}</T>
            <path d={`M114 ${y + 15} C 142 ${y + 15}, 140 110, 168 110`} className={line} strokeWidth="1.5" style={{ animationDelay: `${i * 0.2}s` }} />
          </g>
        );
      })}
      {/* speech dataset node with animated waveform */}
      <circle cx="184" cy="110" r="22" className={boxAccent} strokeWidth="1.5" />
      {[0, 1, 2, 3, 4].map((k) => (
        <rect key={k} x={172 + k * 6} y={102} width="3" height="16" rx="1.5" className="wave-bar fill-accent dark:fill-teal-300" style={{ animationDelay: `${k * 0.15}s` }} />
      ))}
      <T x={184} y={146} size={9.5} cls={sub} weight={500}>Dialect model</T>
      <path d="M206 110 L 246 110" className={line} strokeWidth="1.5" />
      <rect x="246" y="86" width="104" height="48" rx="10" className={boxAccent} strokeWidth="1.5" />
      <T x={298} y={107} size={11}>Dialect</T>
      <T x={298} y={122} size={11}>prediction</T>
      <T x={180} y={206} size={10} cls={sub} weight={500}>Regional dialect speech recognition / classification</T>
    </svg>
  );
}

function Coping() {
  const models = [
    { y: 20, a: "TF-IDF", b: "classical ML" },
    { y: 80, a: "Fine-tuned transformers", b: "BanglaBERT · XLM-R" },
    { y: 140, a: "Retrieval-augmented", b: "LLM approach" },
  ];
  const classes = ["Problem-Focused", "Avoidant", "Social Support", "Spiritual / Relaxation"];
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label="Diagram: Bangla text is classified into four coping strategies by TF-IDF models, fine-tuned transformers and retrieval-augmented LLMs" className="h-full w-full">
      <rect x="8" y="78" width="62" height="44" rx="10" className={boxAccent} strokeWidth="1.5" />
      <T x={39} y={97} size={10.5}>Bangla</T>
      <T x={39} y={111} size={10.5}>text</T>
      {models.map((m, i) => (
        <g key={m.a}>
          <path d={`M70 100 C 86 100, 86 ${m.y + 24}, 100 ${m.y + 24}`} className={line} strokeWidth="1.5" style={{ animationDelay: `${i * 0.25}s` }} />
          <rect x="100" y={m.y} width="128" height="48" rx="10" className={box} />
          <T x={164} y={m.y + 20} size={10}>{m.a}</T>
          <T x={164} y={m.y + 35} size={9} cls={sub} weight={500}>{m.b}</T>
          <path d={`M228 ${m.y + 24} C 240 ${m.y + 24}, 240 110, 252 110`} className={line} strokeWidth="1.5" style={{ animationDelay: `${0.5 + i * 0.25}s` }} />
        </g>
      ))}
      {classes.map((c, i) => (
        <g key={c}>
          <rect x="252" y={22 + i * 44} width="100" height="28" rx="14" className={i === 0 ? boxAccent : box} strokeWidth="1.2" />
          <T x={302} y={40 + i * 44} size={9.5}>{c}</T>
        </g>
      ))}
      <T x={180} y={210} size={10} cls={sub} weight={500}>Coping-strategy classification</T>
    </svg>
  );
}

function Ddos() {
  const steps = ["UNSW-NB15", "Feature selection", "Ensemble model", "Explainability"];
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label="Diagram: UNSW-NB15 traffic data, feature selection, an ensemble detection model, and explainability" className="h-full w-full">
      {steps.map((n, i) => (
        <g key={n}>
          {i > 0 && <path d={`M180 ${30 + (i - 1) * 50 + 30} L 180 ${30 + i * 50}`} className={line} strokeWidth="1.5" style={{ animationDelay: `${i * 0.2}s` }} />}
          <rect x="90" y={30 + i * 50 - 0} width="180" height="30" rx="10" className={i === 0 || i === 3 ? boxAccent : box} strokeWidth={i === 0 || i === 3 ? 1.5 : undefined} />
          <T x={180} y={50 + i * 50} size={11}>{n}</T>
        </g>
      ))}
    </svg>
  );
}

export default function ResearchVisual({ item }: { item: ResearchItem }) {
  return (
    <div className="relative flex aspect-[18/11] w-full items-center justify-center overflow-hidden rounded-xl bg-navy-50 p-3 ring-1 ring-navy-100 md:aspect-auto md:h-full md:min-h-[220px]">
      {item.image ? (
        <Image src={item.image} alt={`Figure from: ${item.title}`} fill sizes="(max-width: 768px) 100vw, 360px" className="object-contain" />
      ) : (
        <>
          {item.visual === "dialect" && <Dialect />}
          {item.visual === "coping" && <Coping />}
          {item.visual === "ddos" && <Ddos />}
        </>
      )}
    </div>
  );
}
