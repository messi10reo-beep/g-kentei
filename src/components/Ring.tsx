interface RingProps {
  /** 0..1 */
  ratio: number;
  size?: number;
  stroke?: number;
  showLabel?: boolean;
}

export function Ring({
  ratio,
  size = 44,
  stroke = 3.5,
  showLabel = true,
}: RingProps): JSX.Element {
  const clamped = Math.min(1, Math.max(0, ratio));
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - clamped);
  const done = clamped >= 1;

  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle
          className="ring-track"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
        />
        <circle
          className={done ? "ring-fill done" : "ring-fill"}
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      {showLabel ? (
        <div className="ring-label">{Math.round(clamped * 100)}</div>
      ) : null}
    </div>
  );
}
