type Props = { label: string; value: number; max: number };

export function ProgressBar({ label, value, max }: Props) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-semibold">{label}</span>
        <span className="text-mute">RM {value} of {max}</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        className="h-2.5 overflow-hidden rounded-full bg-mint"
      >
        <div className="h-full rounded-full bg-sun transition-[width] duration-700" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}