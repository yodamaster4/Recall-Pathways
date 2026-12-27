import { useEffect, useMemo, useState } from "react";
import type { BreathMode } from "../types";
import { Button } from "./ui";

interface Phase {
  label: string;
  seconds: number;
  grow: "grow" | "shrink" | "hold";
}

const SIGH: Phase[] = [
  { label: "Inhale through the nose", seconds: 2, grow: "grow" },
  { label: "Second short inhale", seconds: 1, grow: "grow" },
  { label: "Long slow exhale", seconds: 6, grow: "shrink" },
];

const BOX: Phase[] = [
  { label: "Inhale", seconds: 4, grow: "grow" },
  { label: "Hold", seconds: 4, grow: "hold" },
  { label: "Exhale", seconds: 4, grow: "shrink" },
  { label: "Hold", seconds: 4, grow: "hold" },
];

export function BreathingPacer({
  mode,
  minutes,
  onDone,
}: {
  mode: BreathMode;
  minutes: number;
  onDone: () => void;
}) {
  const phases = mode === "sigh" ? SIGH : BOX;
  const total = minutes * 60;
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsed((n) => n + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (elapsed >= total) {
      onDone();
    }
  }, [elapsed, onDone, total]);

  const cycle = phases.reduce((s, p) => s + p.seconds, 0);
  const t = elapsed % cycle;
  const phase = useMemo(() => {
    let acc = 0;
    for (const p of phases) {
      acc += p.seconds;
      if (t < acc) return p;
    }
    return phases[0];
  }, [phases, t]);

  const remain = Math.max(0, total - elapsed);

  return (
    <div className="stack">
      <p className="muted">
        {mode === "sigh"
          ? "Exhale-focused cyclic sighing. A brief reset for mood and arousal — not a treatment."
          : "Box breathing: equal inhale, hold, exhale, hold. A simple attention reset."}
      </p>
      <div className={`pacer ${phase.grow === "hold" ? "" : phase.grow}`}>
        <div style={{ textAlign: "center", padding: 16 }}>
          <strong>{phase.label}</strong>
          <div className="muted">{Math.floor(remain / 60)}:{String(remain % 60).padStart(2, "0")}</div>
        </div>
      </div>
      <div className="row">
        <Button variant="secondary" onClick={() => setRunning((v) => !v)}>
          {running ? "Pause" : "Resume"}
        </Button>
        <Button variant="ghost" onClick={onDone}>
          End
        </Button>
      </div>
    </div>
  );
}
