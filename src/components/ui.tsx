import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Button({
  children,
  variant = "primary",
  block,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  block?: boolean;
}) {
  const cls = ["btn", variant === "primary" ? "" : variant, block ? "block" : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function Scale({
  value,
  onChange,
  low = "Low",
  high = "High",
}: {
  value: number;
  onChange: (n: number) => void;
  low?: string;
  high?: string;
}) {
  return (
    <div>
      <div className="scale">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            className={value === n ? "on" : ""}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="spread muted" style={{ fontSize: "0.78rem", marginTop: 4 }}>
        <span>{low}</span>
        <span>{high}</span>
      </div>
    </div>
  );
}

export function Overlay({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={title}>
      <div className="topbar">
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
          ←
        </button>
        <strong>{title}</strong>
        <span style={{ width: 44 }} />
      </div>
      <div className="screen">{children}</div>
    </div>
  );
}

export function WeekRing({
  done,
  goal,
}: {
  done: number;
  goal: number;
}) {
  const pct = Math.min(1, goal === 0 ? 0 : done / goal);
  const r = 28;
  const c = 2 * Math.PI * r;
  return (
    <svg className="progress-ring" viewBox="0 0 72 72" aria-label={`${done} of ${goal} days this week`}>
      <circle cx="36" cy="36" r={r} fill="none" stroke="var(--bg-soft)" strokeWidth="7" />
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="7"
        strokeDasharray={`${c * pct} ${c}`}
        strokeLinecap="round"
        transform="rotate(-90 36 36)"
      />
      <text x="36" y="40" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="700">
        {done}/{goal}
      </text>
    </svg>
  );
}
