export function scoreColor(score: number) {
  if (score >= 75) return "text-good";
  if (score >= 50) return "text-warn";
  return "text-bad";
}

/** Circular progress ring showing a 0–100 score. */
export function ScoreRing({ score, label, size = 120 }: { score: number; label: string; size?: number }) {
  const stroke = 10;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - score / 100);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-border" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={`${scoreColor(score)} stroke-current`}
          />
        </svg>
        <span className={`absolute inset-0 flex items-center justify-center text-3xl font-bold ${scoreColor(score)}`}>
          {score}
        </span>
      </div>
      <span className="text-sm font-medium text-muted">{label}</span>
    </div>
  );
}
