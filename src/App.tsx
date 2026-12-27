import { useEffect, useMemo, useState } from "react";
import { Overlay } from "./components/ui";
import { LESSONS } from "./data/lessons";
import { passageById } from "./data/passages";
import { DelayedRecall } from "./screens/DelayedRecall";
import { PassageDrill } from "./screens/PassageDrill";
import { Progress } from "./screens/Progress";
import { Read } from "./screens/Read";
import { ReadingSession } from "./screens/ReadingSession";
import { BreathScreen, Ready } from "./screens/Ready";
import { ReviewSession } from "./screens/ReviewSession";
import { Settings } from "./screens/Settings";
import { Sharpen } from "./screens/Sharpen";
import { ReadyCheck, Today } from "./screens/Today";
import {
  ChunkingDrill,
  FocusSprint,
  MixedReview,
  NamesDrill,
  PalaceDrill,
  StroopDrill,
} from "./screens/drills/DrillKit";
import { useStore } from "./state/store";
import type { BreathMode, DrillId, Source, TabId } from "./types";

type OverlayState =
  | { kind: "none" }
  | { kind: "review" }
  | { kind: "session"; source: Source }
  | { kind: "passage"; id: string }
  | { kind: "lesson"; id: string }
  | { kind: "delayed"; sessionId: string; delay: "1d" | "7d" | "30d" }
  | { kind: "ready-check" }
  | { kind: "breath"; mode: BreathMode; minutes: number }
  | { kind: "drill"; id: DrillId }
  | { kind: "progress" }
  | { kind: "settings" };

const TABS: { id: TabId; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "read", label: "Read" },
  { id: "sharpen", label: "Sharpen" },
  { id: "ready", label: "Ready" },
];

export default function App() {
  const store = useStore();
  const [tab, setTab] = useState<TabId>("today");
  const [overlay, setOverlay] = useState<OverlayState>({ kind: "none" });

  useEffect(() => {
    const pref = store.settings.theme;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = pref === "dark" || (pref === "system" && media.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", dark ? "#12110f" : "#f3efe6");
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [store.settings.theme]);

  const close = () => setOverlay({ kind: "none" });

  const overlayTitle = useMemo(() => {
    switch (overlay.kind) {
      case "review":
        return "Review";
      case "session":
        return overlay.source.title;
      case "passage":
        return "Practice passage";
      case "lesson":
        return "Reading skill";
      case "delayed":
        return "Delayed recall";
      case "ready-check":
        return "Ready check";
      case "breath":
        return "Breathing";
      case "drill":
        return "Sharpen";
      case "progress":
        return "Progress";
      case "settings":
        return "Settings";
      default:
        return "";
    }
  }, [overlay]);

  if (!store.ready) {
    return (
      <div className="app-shell">
        <div className="screen">
          <h1>RecallPath</h1>
          <p className="muted">Read it. Recall it. Keep it.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <strong>RecallPath</strong>
          <span>Read it. Recall it. Keep it.</span>
        </div>
        <button
          type="button"
          className="icon-btn"
          aria-label="Settings"
          onClick={() => setOverlay({ kind: "settings" })}
        >
          ⚙
        </button>
      </header>

      <main className="screen">
        {!store.settings.installHintDismissed && (
          <div className="banner">
            On iPhone: Share → Add to Home Screen. That gives offline use and more durable storage.
            <div style={{ marginTop: 8 }}>
              <button
                type="button"
                className="btn secondary"
                onClick={() => void store.saveSettings({ installHintDismissed: true, onboardingDone: true })}
              >
                Got it
              </button>
            </div>
          </div>
        )}
        {tab === "today" && (
          <Today
            onReview={() => setOverlay({ kind: "review" })}
            onReadSource={(source) => setOverlay({ kind: "session", source })}
            onPassage={(passage) => setOverlay({ kind: "passage", id: passage.id })}
            onDelayed={(sessionId, delay) => setOverlay({ kind: "delayed", sessionId, delay })}
            onBreath={() => setOverlay({ kind: "breath", mode: "sigh", minutes: 1 })}
            onReadyCheck={() => setOverlay({ kind: "ready-check" })}
            onProgress={() => setOverlay({ kind: "progress" })}
          />
        )}
        {tab === "read" && (
          <Read
            onSession={(source) => setOverlay({ kind: "session", source })}
            onPassage={(passage) => setOverlay({ kind: "passage", id: passage.id })}
            onLesson={(id) => setOverlay({ kind: "lesson", id })}
            onReview={() => setOverlay({ kind: "review" })}
          />
        )}
        {tab === "sharpen" && (
          <Sharpen onDrill={(id) => setOverlay({ kind: "drill", id })} />
        )}
        {tab === "ready" && (
          <Ready
            onBreath={(mode, minutes) => setOverlay({ kind: "breath", mode, minutes })}
            onProgress={() => setOverlay({ kind: "progress" })}
            onSettings={() => setOverlay({ kind: "settings" })}
          />
        )}
      </main>

      <nav className="tabbar" aria-label="Primary">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={tab === item.id ? "active" : ""}
            onClick={() => setTab(item.id)}
          >
            <TabIcon id={item.id} />
            {item.label}
          </button>
        ))}
      </nav>

      {overlay.kind !== "none" && (
        <Overlay title={overlayTitle} onClose={close}>
          {overlay.kind === "review" && <ReviewSession onClose={close} />}
          {overlay.kind === "session" && (
            <ReadingSession source={overlay.source} onClose={close} />
          )}
          {overlay.kind === "passage" && passageById(overlay.id) ? (
            <PassageDrill passage={passageById(overlay.id)!} onClose={close} />
          ) : null}
          {overlay.kind === "lesson" && <LessonView id={overlay.id} />}
          {overlay.kind === "delayed" && store.sessions.find((s) => s.id === overlay.sessionId) ? (
            <DelayedRecall
              session={store.sessions.find((s) => s.id === overlay.sessionId)!}
              kind={overlay.delay}
              onClose={close}
            />
          ) : null}
          {overlay.kind === "ready-check" && <ReadyCheck onClose={close} />}
          {overlay.kind === "breath" && (
            <BreathScreen mode={overlay.mode} minutes={overlay.minutes} onClose={close} />
          )}
          {overlay.kind === "drill" && overlay.id === "chunking" && <ChunkingDrill onClose={close} />}
          {overlay.kind === "drill" && overlay.id === "focus" && <FocusSprint onClose={close} />}
          {overlay.kind === "drill" && overlay.id === "palace" && <PalaceDrill onClose={close} />}
          {overlay.kind === "drill" && overlay.id === "names" && <NamesDrill onClose={close} />}
          {overlay.kind === "drill" && overlay.id === "stroop" && <StroopDrill onClose={close} />}
          {overlay.kind === "drill" && overlay.id === "mixed" && <MixedReview onClose={close} />}
          {overlay.kind === "progress" && <Progress />}
          {overlay.kind === "settings" && <Settings />}
        </Overlay>
      )}
    </div>
  );
}

function LessonView({ id }: { id: string }) {
  const lesson = LESSONS.find((item) => item.id === id);
  if (!lesson) return null;
  return (
    <div className="stack">
      <h1>{lesson.title}</h1>
      {lesson.body.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <div className="banner">{lesson.practice}</div>
    </div>
  );
}

function TabIcon({ id }: { id: TabId }) {
  if (id === "today") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </svg>
    );
  }
  if (id === "read") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 5h7a3 3 0 0 1 3 3v11H7a3 3 0 0 0-3 3V5z" />
        <path d="M20 5h-7a3 3 0 0 0-3 3v11h7a3 3 0 0 1 3 3V5z" />
      </svg>
    );
  }
  if (id === "sharpen") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 19 14 5l6 4-10 14H4v-4z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.6-7 10-7 10z" />
    </svg>
  );
}
