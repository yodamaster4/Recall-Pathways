import { Button, Field } from "../components/ui";
import { useStore } from "../state/store";
import type { ThemePref } from "../types";

export function Settings() {
  const store = useStore();
  const s = store.settings;
  return (
    <div className="stack">
      <h1>Settings</h1>
      <Field label="Theme">
        <select
          value={s.theme}
          onChange={(e) => void store.saveSettings({ theme: e.target.value as ThemePref })}
        >
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </Field>
      <Field label={`Desired retention ${(s.desiredRetention * 100).toFixed(0)}%`}>
        <input
          type="range"
          min={0.8}
          max={0.95}
          step={0.01}
          value={s.desiredRetention}
          onChange={(e) => void store.saveSettings({ desiredRetention: Number(e.target.value) })}
        />
      </Field>
      <p className="muted">FSRS schedules the next review when estimated recall falls to this target. Higher targets mean more reviews.</p>
      <Field label="Weekly goal (days)">
        <input
          type="number"
          min={1}
          max={7}
          value={s.dailyGoalDays}
          onChange={(e) => void store.saveSettings({ dailyGoalDays: Number(e.target.value) })}
        />
      </Field>
      <Field label="Routine length">
        <select
          value={s.routineLength}
          onChange={(e) =>
            void store.saveSettings({
              routineLength: e.target.value as "short" | "standard",
            })
          }
        >
          <option value="short">Short</option>
          <option value="standard">Standard, with optional breath</option>
        </select>
      </Field>
      <div className="card">
        <strong>Honest framing</strong>
        <p className="muted">
          RecallPath does not claim to raise IQ, boost brain power by a percentage, or prevent decline. Drill scores stay on the drill. Mental-health tools are self-help supports.
        </p>
      </div>
      <Button variant="secondary" block onClick={() => void store.saveSettings({ onboardingDone: false })}>
        Show install hint again
      </Button>
    </div>
  );
}
