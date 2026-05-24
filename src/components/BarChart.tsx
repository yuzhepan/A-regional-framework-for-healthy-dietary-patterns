import type { DomainScore } from "../lib/types";

interface BarChartProps {
  scores: DomainScore[];
}

export function BarChart({ scores }: BarChartProps) {
  return (
    <div className="space-y-3" aria-label="Domain score bar chart">
      {scores.map((score) => (
        <div key={score.domain.id} className="grid gap-2 sm:grid-cols-[160px_1fr_56px] sm:items-center">
          <div className="text-sm font-medium text-ink">{score.domain.shortTitle}</div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-moss transition-all"
              style={{ width: `${score.percent}%` }}
            />
          </div>
          <div className="text-sm tabular-nums text-slate-600 sm:text-right">{score.percent}%</div>
        </div>
      ))}
    </div>
  );
}
