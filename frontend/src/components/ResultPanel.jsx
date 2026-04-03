import { PRIORITY_STYLES } from "../types/ticket";

export function ResultPanel({ result }) {
  if (!result) {
    return (
      <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/30 p-6">
        <p className="font-display text-lg text-white">Analysis Result</p>
        <p className="mt-3 text-sm text-slate-400">
          Your most recent analyzed ticket will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-panel/80 p-6 backdrop-blur">
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-lg text-white">Analysis Result</p>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${PRIORITY_STYLES[result.priority]}`}>
          {result.priority}
        </span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Metric label="Category" value={result.category} />
        <Metric label="Urgency" value={result.urgency ? "Yes" : "No"} />
        <Metric label="Confidence" value={`${Math.round(result.confidence * 100)}%`} />
        <Metric label="Keywords" value={result.keywords.length ? result.keywords.join(", ") : "None"} />
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-950/50 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-medium text-slate-100">{value}</p>
    </div>
  );
}
