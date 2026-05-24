interface ScorePillProps {
  value: number;
  label: string;
  active: boolean;
  onClick: () => void;
}

export function ScorePill({ value, label, active, onClick }: ScorePillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-16 flex-col justify-center rounded-md border px-3 py-2 text-left transition ${
        active
          ? "border-moss bg-moss text-white shadow-sm"
          : "border-slate-200 bg-white text-slate-700 hover:border-sage hover:bg-slate-50"
      }`}
      aria-pressed={active}
    >
      <span className="text-base font-semibold">{value}</span>
      <span className="text-xs leading-snug">{label}</span>
    </button>
  );
}
