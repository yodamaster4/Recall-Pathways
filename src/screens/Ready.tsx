import { useMemo, useState } from "react";
import { BreathingPacer } from "../components/BreathingPacer";
import { Button, Field, Scale } from "../components/ui";
import { applyBackup, downloadBackup, readBackupFile } from "../lib/backup";
import { todayKey, uid } from "../lib/dates";
import { useStore } from "../state/store";
import type { BreathMode } from "../types";

export function Ready({
  onBreath,
  onProgress,
  onSettings,
}: {
  onBreath: (mode: BreathMode, minutes: number) => void;
  onProgress: () => void;
  onSettings: () => void;
}) {
  const store = useStore();
  const [mood, setMood] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [stress, setStress] = useState(3);
  const [note, setNote] = useState("");
  const lowMoods = store.moods.filter((m) => m.mood <= 1).slice(-3);
  const showSupport = lowMoods.length >= 2 || store.readiness.filter((r) => r.mood <= 1).length >= 2;

  return (
    <div>
      <div className="spread">
        <h1>Ready</h1>
        <Button variant="ghost" onClick={onSettings}>
          Settings
        </Button>
      </div>
      <p className="muted">
        Sleep, movement, stress, and mood support the systems that learn. These tools are self-help supports, not diagnosis or treatment.
      </p>

      {showSupport ? (
        <div className="banner alert">
          If distress feels heavy or unsafe, talk with someone you trust or a professional. In the US, call or text 988 for the Suicide & Crisis Lifeline.
        </div>
      ) : null}

      <div className="card stack">
        <strong>Breathing reset</strong>
        <p className="muted">1–5 minutes. Visual pacer always available.</p>
        <div className="grid-2">
          <Button onClick={() => onBreath("sigh", 1)}>Sigh · 1 min</Button>
          <Button variant="secondary" onClick={() => onBreath("box", 1)}>Box · 1 min</Button>
          <Button variant="secondary" onClick={() => onBreath("sigh", 5)}>Sigh · 5 min</Button>
          <Button variant="secondary" onClick={() => onBreath("box", 5)}>Box · 5 min</Button>
        </div>
      </div>

      <div className="card stack">
        <strong>Mood check-in</strong>
        <p className="muted">Mood</p>
        <Scale value={mood} onChange={setMood} />
        <p className="muted">Energy</p>
        <Scale value={energy} onChange={setEnergy} />
        <p className="muted">Stress</p>
        <Scale value={stress} onChange={setStress} low="Calm" high="High" />
        <Field label="Optional note">
          <textarea value={note} onChange={(e) => setNote(e.target.value)} />
        </Field>
        <Button
          block
          onClick={() => {
            void store
              .addMood({
                id: uid(),
                createdAt: new Date().toISOString(),
                mood,
                energy,
                stress,
                note,
              })
              .then(() => store.touch("mood"))
              .then(() => setNote(""));
          }}
        >
          Save mood
        </Button>
      </div>

      <ReframeCard />
      <JournalCard />
      <ReadinessLog />
      <Insights />

      <div className="card stack">
        <strong>Backup</strong>
        <p className="muted">
          Data stays on this device. Home Screen install helps storage last; still export JSON now and then.
          {store.persisted ? " Persistent storage is on." : " Persistent storage is not granted yet."}
        </p>
        <Button
          block
          onClick={() => {
            void downloadBackup().then(() =>
              store.saveSettings({ lastExportAt: new Date().toISOString() }),
            );
          }}
        >
          Export JSON
        </Button>
        <ImportControls />
      </div>

      <Button variant="secondary" block onClick={onProgress}>
        Open progress and retention
      </Button>
    </div>
  );
}

function ReframeCard() {
  const store = useStore();
  const [open, setOpen] = useState(false);
  const [situation, setSituation] = useState("");
  const [thought, setThought] = useState("");
  const [feeling, setFeeling] = useState("");
  const [evidenceFor, setEvidenceFor] = useState("");
  const [evidenceAgainst, setEvidenceAgainst] = useState("");
  const [balanced, setBalanced] = useState("");
  const [nextAction, setNextAction] = useState("");

  return (
    <div className="card stack">
      <strong>Thought reframe</strong>
      <p className="muted">A CBT-style skills practice, not therapy. Saved privately on this device.</p>
      {!open ? (
        <Button variant="secondary" block onClick={() => setOpen(true)}>
          Start a reframe
        </Button>
      ) : (
        <>
          <Field label="Situation"><textarea value={situation} onChange={(e) => setSituation(e.target.value)} /></Field>
          <Field label="Automatic thought"><textarea value={thought} onChange={(e) => setThought(e.target.value)} /></Field>
          <Field label="Feeling"><input value={feeling} onChange={(e) => setFeeling(e.target.value)} /></Field>
          <Field label="Evidence for"><textarea value={evidenceFor} onChange={(e) => setEvidenceFor(e.target.value)} /></Field>
          <Field label="Evidence against"><textarea value={evidenceAgainst} onChange={(e) => setEvidenceAgainst(e.target.value)} /></Field>
          <Field label="Balanced thought"><textarea value={balanced} onChange={(e) => setBalanced(e.target.value)} /></Field>
          <Field label="Next small action"><input value={nextAction} onChange={(e) => setNextAction(e.target.value)} /></Field>
          <Button
            block
            disabled={!thought.trim() || !balanced.trim()}
            onClick={() => {
              void store
                .addReframe({
                  id: uid(),
                  situation,
                  thought,
                  feeling,
                  evidenceFor,
                  evidenceAgainst,
                  balanced,
                  nextAction,
                  createdAt: new Date().toISOString(),
                })
                .then(() => store.touch("reframe"))
                .then(() => setOpen(false));
            }}
          >
            Save reframe
          </Button>
        </>
      )}
      {store.reframes.slice(-3).reverse().map((row) => (
        <p key={row.id} className="muted">{row.balanced}</p>
      ))}
    </div>
  );
}

function JournalCard() {
  const store = useStore();
  const [one, setOne] = useState("");
  const [two, setTwo] = useState("");
  const [three, setThree] = useState("");
  const [free, setFree] = useState("");
  return (
    <div className="card stack">
      <strong>Gratitude or a short write</strong>
      <p className="muted">Three good things, or a brief expressive note. Small average benefits in studies; not a treatment.</p>
      <Field label="Good thing 1"><input value={one} onChange={(e) => setOne(e.target.value)} /></Field>
      <Field label="Good thing 2"><input value={two} onChange={(e) => setTwo(e.target.value)} /></Field>
      <Field label="Good thing 3"><input value={three} onChange={(e) => setThree(e.target.value)} /></Field>
      <Field label="Or a free write"><textarea value={free} onChange={(e) => setFree(e.target.value)} /></Field>
      <Button
        block
        onClick={() => {
          const items = [one, two, three].map((s) => s.trim()).filter(Boolean);
          void store
            .addJournal({
              id: uid(),
              kind: items.length ? "gratitude" : "expressive",
              items,
              text: free,
              createdAt: new Date().toISOString(),
            })
            .then(() => store.touch("journal"))
            .then(() => {
              setOne("");
              setTwo("");
              setThree("");
              setFree("");
            });
        }}
      >
        Save note
      </Button>
    </div>
  );
}

function ReadinessLog() {
  const store = useStore();
  const today = todayKey();
  const existing = store.readiness.find((r) => r.date === today);
  const [sleepHours, setSleepHours] = useState(existing?.sleepHours ?? 7);
  const [sleepQuality, setSleepQuality] = useState(existing?.sleepQuality ?? 3);
  const [movementMin, setMovementMin] = useState(existing?.movementMin ?? 0);
  const [phoneAway, setPhoneAway] = useState(existing?.phoneAway ?? false);
  return (
    <div className="card stack">
      <strong>Sleep, movement, focus environment</strong>
      <Field label="Sleep hours">
        <input type="number" min={0} max={14} step={0.5} value={sleepHours} onChange={(e) => setSleepHours(Number(e.target.value))} />
      </Field>
      <p className="muted">Sleep quality</p>
      <Scale value={sleepQuality} onChange={setSleepQuality} />
      <Field label="Movement minutes">
        <input type="number" min={0} max={300} value={movementMin} onChange={(e) => setMovementMin(Number(e.target.value))} />
      </Field>
      <label className="row">
        <input type="checkbox" checked={phoneAway} onChange={(e) => setPhoneAway(e.target.checked)} />
        Read without the phone nearby
      </label>
      <Button
        variant="secondary"
        block
        onClick={() => {
          void store.saveReadiness({
            date: today,
            sleepHours,
            sleepQuality,
            movementMin,
            mood: existing?.mood ?? 3,
            energy: existing?.energy ?? 3,
            stress: existing?.stress ?? 3,
            focus: existing?.focus ?? 3,
            phoneAway,
          });
        }}
      >
        Save readiness log
      </Button>
    </div>
  );
}

function Insights() {
  const store = useStore();
  const rows = useMemo(() => {
    return store.readiness
      .map((ready) => {
        const dayRecalls = store.recalls.filter((r) => r.createdAt.slice(0, 10) === ready.date);
        const avg =
          dayRecalls.length === 0
            ? null
            : Math.round(dayRecalls.reduce((s, r) => s + r.score, 0) / dayRecalls.length);
        return { ...ready, avg };
      })
      .filter((r) => r.avg !== null);
  }, [store.readiness, store.recalls]);

  if (store.readiness.length < 10) {
    return (
      <div className="card">
        <strong>Insights</strong>
        <p className="muted">
          Patterns appear after about 10 days of logs. Correlations here are personal observations, not proof of cause.
        </p>
      </div>
    );
  }

  const highSleep = rows.filter((r) => r.sleepHours >= 7);
  const lowSleep = rows.filter((r) => r.sleepHours < 7);
  const avg = (list: typeof rows) =>
    list.length ? Math.round(list.reduce((s, r) => s + (r.avg ?? 0), 0) / list.length) : null;

  return (
    <div className="card">
      <strong>Insights</strong>
      <p className="muted">Your patterns, not proof of cause.</p>
      <p>Recall after 7+ hours sleep: {avg(highSleep) ?? "—"}%</p>
      <p>Recall after under 7 hours: {avg(lowSleep) ?? "—"}%</p>
    </div>
  );
}

function ImportControls() {
  const store = useStore();
  const [message, setMessage] = useState("");
  return (
    <div className="stack">
      <label className="btn secondary block" style={{ display: "grid", placeItems: "center" }}>
        Import JSON
        <input
          type="file"
          accept="application/json"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const mode = window.confirm("OK = merge with current data. Cancel = replace everything.")
              ? "merge"
              : "replace";
            if (mode === "replace" && !window.confirm("Replace all local RecallPath data with this backup?")) {
              return;
            }
            void readBackupFile(file)
              .then((payload) => applyBackup(payload, mode))
              .then(() => store.refresh())
              .then(() => setMessage(`Imported with ${mode}.`))
              .catch((err: unknown) => setMessage(err instanceof Error ? err.message : "Import failed."));
          }}
        />
      </label>
      {message ? <p className="muted">{message}</p> : null}
    </div>
  );
}

export function BreathScreen({
  mode,
  minutes,
  onClose,
}: {
  mode: BreathMode;
  minutes: number;
  onClose: () => void;
}) {
  return (
    <div className="stack">
      <h1>{mode === "sigh" ? "Cyclic sighing" : "Box breathing"}</h1>
      <BreathingPacer mode={mode} minutes={minutes} onDone={onClose} />
    </div>
  );
}
