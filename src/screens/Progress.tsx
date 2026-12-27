import { monthKeys, weekKeys } from "../lib/dates";
import { retentionForSession } from "../lib/schedule";
import { MASTERY_EXPLAINER } from "../lib/mastery";
import { useStore } from "../state/store";

export function Progress() {
  const store = useStore();
  const week = weekKeys().filter((d) => store.activity.some((a) => a.date === d)).length;
  const month = monthKeys().filter((d) => store.activity.some((a) => a.date === d)).length;
  const calibrated = store.recalls.filter((r) => r.kind === "immediate");

  return (
    <div className="stack">
      <h1>Progress</h1>
      <p className="muted">Consistency, retention, and calibration. Scores describe reading recall and drill practice.</p>
      <div className="grid-2">
        <div className="kpi"><span className="muted">This week</span><b>{week} days</b></div>
        <div className="kpi"><span className="muted">This month</span><b>{month} days</b></div>
      </div>

      <div className="card">
        <strong>Reading retention</strong>
        <p className="muted">Immediate vs 1-day, 7-day, and 30-day recall.</p>
        {store.sessions.filter((s) => s.completedAt).length === 0 ? (
          <p className="muted">Finish a reading session to start the curve.</p>
        ) : (
          store.sessions
            .filter((s) => s.completedAt)
            .map((session) => {
              const curve = retentionForSession(store.recalls, session.id);
              return (
                <div key={session.id} style={{ marginBottom: 10 }}>
                  <strong>{session.section}</strong>
                  <p className="muted">
                    Now {curve.immediate ?? "—"}% · 1d {curve["1d"] ?? "—"}% · 7d {curve["7d"] ?? "—"}% · 30d {curve["30d"] ?? "—"}%
                  </p>
                </div>
              );
            })
        )}
      </div>

      <div className="card">
        <strong>Calibration</strong>
        <p className="muted">Confidence before checking vs actual recall.</p>
        {calibrated.slice(-6).reverse().map((row) => (
          <p key={row.id}>
            Confidence {row.confidence}/5 · recall {row.score}%
          </p>
        ))}
      </div>

      <div className="card">
        <strong>Mastery map</strong>
        <p className="muted">{MASTERY_EXPLAINER}</p>
        {store.mastery.length === 0 ? <p className="muted">No mastery days yet.</p> : null}
        {store.mastery.map((row) => (
          <p key={`${row.skillId}-${row.level}`}>
            {row.skillId} L{row.level}: {row.passesByDay.length}/2 days
            {row.masteredAt ? " · mastered" : ""}
          </p>
        ))}
      </div>
    </div>
  );
}
