import { DRILLS } from "../data/drills";
import { isLevelUnlocked, MASTERY_EXPLAINER, masteryProgress } from "../lib/mastery";
import { useStore } from "../state/store";
import type { DrillId } from "../types";

export function Sharpen({ onDrill }: { onDrill: (id: DrillId) => void }) {
  const store = useStore();
  return (
    <div>
      <h1>Sharpen</h1>
      <p className="muted">
        Short drills for specific skills. Results describe the drill, not general intelligence.
      </p>
      <div className="banner">{MASTERY_EXPLAINER}</div>
      {DRILLS.map((drill) => {
        const progress = masteryProgress(store.mastery, drill.id, 1);
        const best = store.drillResults
          .filter((r) => r.drill === drill.id)
          .sort((a, b) => b.accuracy - a.accuracy)[0];
        return (
          <button
            key={drill.id}
            type="button"
            className="list-btn"
            onClick={() => onDrill(drill.id)}
          >
            <strong>{drill.name}</strong>
            <span className="muted">{drill.framing}</span>
            <span className="muted">
              {drill.minutes} · {progress.mastered ? "Level 1 mastered" : `${progress.days}/2 days`}
              {best ? ` · best ${best.accuracy}%` : ""}
              {drill.levels > 1 && !isLevelUnlocked(store.mastery, drill.id, 2) ? " · higher levels locked" : ""}
            </span>
          </button>
        );
      })}
    </div>
  );
}
