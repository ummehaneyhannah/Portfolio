import type { ProjectItem } from "@/lib/content";

/**
 * Small animated picture for each project card.
 * Labels only repeat what the project description already says; no results or numbers.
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

function DeepQuery() {
  const steps = [
    { x: 8, a: "Question", b: "" },
    { x: 100, a: "Web", b: "search" },
    { x: 192, a: "Read", b: "sources" },
    { x: 284, a: "Cited", b: "answer" },
  ];
  return (
    <svg viewBox="0 0 360 160" role="img" aria-label="Diagram: a question goes through web search and reading full sources to produce a cited answer" className="h-full w-full">
      {steps.map((s, i) => (
        <g key={s.a}>
          {i > 0 && <path d={`M${s.x - 24} 62 L ${s.x} 62`} className={line} strokeWidth="1.5" style={{ animationDelay: `${i * 0.2}s` }} />}
          <rect x={s.x} y="38" width="68" height="48" rx="10" className={i === 0 || i === 3 ? boxAccent : box} strokeWidth={i === 0 || i === 3 ? 1.5 : undefined} />
          <T x={s.x + 34} y={s.b ? 59 : 66} size={10.5}>{s.a}</T>
          {s.b && <T x={s.x + 34} y={73} size={10.5}>{s.b}</T>}
        </g>
      ))}
      <rect x="48" y="112" width="98" height="26" rx="13" className={box} />
      <T x={97} y={129} size={9.5}>PDF + citations</T>
      <rect x="214" y="112" width="98" height="26" rx="13" className={box} />
      <T x={263} y={129} size={9.5}>Image prompts</T>
      <circle r="3.5" className="fill-accent dark:fill-teal-300">
        <animateMotion dur="4s" repeatCount="indefinite" path="M42 98 L 318 98" />
      </circle>
    </svg>
  );
}

function Sentiment() {
  return (
    <svg viewBox="0 0 360 160" role="img" aria-label="Diagram: a movie review is classified as positive or negative by a TF-IDF baseline and a fine-tuned DistilBERT model" className="h-full w-full">
      <rect x="8" y="55" width="72" height="50" rx="10" className={boxAccent} strokeWidth="1.5" />
      <T x={44} y={77} size={10.5}>Movie</T>
      <T x={44} y={91} size={10.5}>review</T>
      {["TF-IDF + LogReg", "DistilBERT"].map((n, i) => (
        <g key={n}>
          <path d={`M80 80 C 100 80, 100 ${42 + i * 76}, 120 ${42 + i * 76}`} className={line} strokeWidth="1.5" style={{ animationDelay: `${i * 0.25}s` }} />
          <rect x="120" y={26 + i * 76} width="112" height="32" rx="9" className={box} />
          <T x={176} y={46 + i * 76} size={10}>{n}</T>
          <path d={`M232 ${42 + i * 76} C 252 ${42 + i * 76}, 252 80, 272 80`} className={line} strokeWidth="1.5" style={{ animationDelay: `${0.4 + i * 0.25}s` }} />
        </g>
      ))}
      <rect x="272" y="42" width="80" height="26" rx="13" className={boxAccent} strokeWidth="1.5" />
      <T x={312} y={59} size={10}>Positive</T>
      <rect x="272" y="92" width="80" height="26" rx="13" className={box} />
      <T x={312} y={109} size={10}>Negative</T>
      <T x={180} y={148} size={9.5} cls={sub} weight={500}>Streamlit demo</T>
    </svg>
  );
}

function Calls() {
  const bars = [46, 78, 58, 92, 66];
  return (
    <svg viewBox="0 0 360 160" role="img" aria-label="Diagram: customer support call transcripts go through text analytics and NLP to produce insights" className="h-full w-full">
      <rect x="8" y="48" width="86" height="64" rx="10" className={boxAccent} strokeWidth="1.5" />
      <T x={51} y={76} size={10.5}>Call</T>
      <T x={51} y={91} size={10.5}>transcripts</T>
      <path d="M94 80 L 126 80" className={line} strokeWidth="1.5" />
      <rect x="126" y="48" width="86" height="64" rx="10" className={box} />
      <T x={169} y={76} size={10.5}>Text analytics</T>
      <T x={169} y={91} size={10.5}>+ NLP</T>
      <path d="M212 80 L 244 80" className={line} strokeWidth="1.5" style={{ animationDelay: "0.3s" }} />
      <rect x="244" y="30" width="108" height="100" rx="10" className={box} />
      {bars.map((h, k) => (
        <rect key={k} x={256 + k * 19} y={118 - h * 0.7} width="11" height={h * 0.7} rx="3" className="wave-bar fill-accent dark:fill-teal-300" style={{ animationDelay: `${k * 0.18}s`, transformOrigin: "bottom" }} />
      ))}
      <T x={298} y={146} size={9.5} cls={sub} weight={500}>Insights</T>
    </svg>
  );
}

export default function ProjectVisual({ item }: { item: ProjectItem }) {
  return (
    <div className="flex aspect-[9/4] w-full items-center justify-center overflow-hidden rounded-xl bg-navy-50 p-2 ring-1 ring-navy-100">
      {item.visual === "deepquery" && <DeepQuery />}
      {item.visual === "sentiment" && <Sentiment />}
      {item.visual === "calls" && <Calls />}
    </div>
  );
}
