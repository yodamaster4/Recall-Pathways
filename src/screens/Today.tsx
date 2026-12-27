import { useState } from "react";
import { Button, Scale, WeekRing } from "../components/ui";
import { PASSAGES } from "../data/passages";
import { greeting, todayKey, weekKeys } from "../lib/dates";
import { delayedPrompts, dueCards } from "../lib/schedule";
import { useStore } from "../state/store";
import type { Passage, Source } from "../types";

export function Today({
  onReview,
  onReadSource,
  onPassage,
  onDelayed,
  onBreath,
  onReadyCheck,
  onProgress,
}: {
  onReview: () => void;
  onReadSource: (source: Source) => void;
  onPassage: (passage: Passage) => void;
  onDelayed: (sessionId: string, kind: "1d" | "7d" | "30d") => void;
  onBreath: () => void;
  onReadyCheck: () => void;
  onProgress: () => void;
}) {
  const store = useStore();
  const today = todayKey();
  const week = weekKeys();
  const practiced = week.filter((d) => store.activity.some((a) => a.date === d)).length;
  const due = dueCards(store.cards);
  const delayed = delayedPrompts(store.sessions, store.recalls);
  const reading = store.sources.find((s) => s.status === "reading") ?? store.sources[0];
  const readiness = store.readiness.find((r) => r.date === today);
  const lastActive = [...store.activity].sort((a, b) => b.date.localeCompare(a.date))[0];
  const welcomeBack = Boolean(lastActive && lastActive.date !== today && store.activity.length > 0);
  const passage = PASSAGES.find((p) => p.level === 1) ?? PASSAGES[0];

  return (
    <div>
      <div className="spread">
        <div>
          <p className="muted">{greeting()}</p>
          <h1>Today’s path</h1>
        </div>
        <button type="button" className="ring-btn" onClick={onProgress} aria-label="Progress">
          <WeekRing done={practiced} goal={store.settings.dailyGoalDays} />
        </button>
      </div>
      <p className="muted">
        A 5–10 minute routine. Weekly goal: {store.settings.dailyGoalDays} of 7 days. Missed days do not reset progress.
      </p>
      {welcomeBack ? (
        <div className="banner">Welcome back. Pick up the next due review or a short reading rep.</div>
      ) : null}

      <div className="card">
        <div className="spread">
          <div>
            <strong>1. Ready check</strong>
            <p className="muted">Sleep, movement, mood, focus — about 30 seconds.</p>
          </div>
          {readiness ? <span className="muted">Saved</span> : null}
        </div>
        <Button variant={readiness ? "secondary" : "primary"} block onClick={onReadyCheck}>
          {readiness ? "Update check-in" : "Start check-in"}
        </Button>
      </div>

      <div className="card">
        <strong>2. Due reviews</strong>
        <p className="muted">
          {due.length} FSRS card{due.length === 1 ? "" : "s"} due. Recall before you flip.
        </p>
        <Button block disabled={due.length === 0} onClick={onReview}>
          {due.length ? "Review due cards" : "Nothing due"}
        </Button>
      </div>

      {delayed.length > 0 && (
        <div className="card">
          <strong>Delayed chapter recall</strong>
          <p className="muted">How much do you still remember?</p>
          {delayed.slice(0, 3).map((prompt) => (
            <button
              key={`${prompt.session.id}-${prompt.kind}`}
              type="button"
              className="list-btn"
              onClick={() => onDelayed(prompt.session.id, prompt.kind)}
            >
              <strong>{prompt.session.section}</strong>
              <span className="muted">{prompt.kind} recall</span>
            </button>
          ))}
        </div>
      )}

      <div className="card">
        <strong>3. One reading rep</strong>
        <p className="muted">
          {reading
            ? `Continue ${reading.title}, or practice a built-in passage.`
            : "No book logged yet. A short original passage is ready."}
        </p>
        {reading ? (
          <Button block onClick={() => onReadSource(reading)}>
            Continue {reading.title}
          </Button>
        ) : null}
        <div style={{ height: 8 }} />
        {passage ? (
          <Button variant="secondary" block onClick={() => onPassage(passage)}>
            Practice: {passage.title}
          </Button>
        ) : null}
      </div>

      {store.settings.routineLength === "standard" && (
        <div className="card">
          <strong>4. Optional reset</strong>
          <p className="muted">One minute of cyclic sighing or box breathing.</p>
          <Button variant="secondary" block onClick={onBreath}>
            Breathe for a minute
          </Button>
        </div>
      )}

      <p className="muted" style={{ fontSize: "0.85rem" }}>
        RecallPath builds reading recall, review habits, and daily readiness. It does not raise IQ or treat a medical condition.
      </p>
    </div>
  );
}

export function ReadyCheck({ onClose }: { onClose: () => void }) {
  const store = useStore();
  const today = todayKey();
  const existing = store.readiness.find((r) => r.date === today);
  const [sleepHours, setSleepHours] = useState(existing?.sleepHours ?? 7);
  const [movementMin, setMovementMin] = useState(existing?.movementMin ?? 20);
  const [mood, setMood] = useState(existing?.mood ?? 3);
  const [focus, setFocus] = useState(existing?.focus ?? 3);

  return (
    <div className="stack">
      <h1>Ready check</h1>
      <label className="field">
        <span>Sleep hours last night</span>
        <input
          type="number"
          min={0}
          max={14}
          step={0.5}
          value={sleepHours}
          onChange={(e) => setSleepHours(Number(e.target.value))}
        />
      </label>
      <label className="field">
        <span>Movement minutes yesterday</span>
        <input
          type="number"
          min={0}
          max={300}
          value={movementMin}
          onChange={(e) => setMovementMin(Number(e.target.value))}
        />
      </label>
      <div>
        <p className="muted">Mood</p>
        <Scale value={mood} onChange={setMood} />
      </div>
      <div>
        <p className="muted">Focus</p>
        <Scale value={focus} onChange={setFocus} />
      </div>
      <Button
        block
        onClick={() => {
          void store
            .saveReadiness({
              date: today,
              sleepHours,
              sleepQuality: existing?.sleepQuality ?? 3,
              movementMin,
              mood,
              energy: existing?.energy ?? 3,
              stress: existing?.stress ?? 3,
              focus,
              phoneAway: existing?.phoneAway ?? false,
            })
            .then(() => store.touch("ready"))
            .then(onClose);
        }}
      >
        Save check-in
      </Button>
    </div>
  );
}
