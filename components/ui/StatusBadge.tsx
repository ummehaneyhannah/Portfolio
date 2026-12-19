import type { ResearchStatus } from "@/lib/content";

const styles: Record<ResearchStatus, string> = {
  Accepted: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  "Under Review": "bg-amber-50 text-amber-800 ring-amber-200",
  Ongoing: "bg-sky-50 text-sky-800 ring-sky-200",
};

export default function StatusBadge({ status }: { status: ResearchStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${styles[status]}`}>
      {status}
    </span>
  );
}
