import { useEffect, useMemo, useState } from "react";
import { Button, Field } from "../../components/ui";
import { CHUNK_TIPS, NAME_BANK } from "../../data/drills";
import { PASSAGES } from "../../data/passages";
import { uid } from "../../lib/dates";
import { isLevelUnlocked, masteryProgress } from "../../lib/mastery";
import { useStore } from "../../state/store";

function pick<T>(items: T[], n: number): T[] {
  return [...items].sort(() => Math.random() - 0.5).slice(0, n);
}

export function useDrillLevel(skillId: string, max: number) {
  const store = useStore();
  const unlocked = Array.from({ length: max }, (_, i) => i + 1).filter((level) =>
    isLevelUnlocked(store.mastery, skillId, level),
  );
  const [level, setLevel] = useState(unlocked[unlocked.length - 1] ?? 1);
  return { store, level, setLevel, unlocked, progress: masteryProgress(store.mastery, skillId, level) };
}

export function ChunkingDrill({ onClose }: { onClose: () => void }) {
  const { store, level, setLevel, unlocked, progress } = useDrillLevel("chunking", 5);
  const span = 4 + level;
  const [phase, setPhase] = useState<"tip" | "show" | "recall" | "done">("tip");
  const [items, setItems] = useState<string[]>([]);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);

  function start() {
    const next = Array.from({ length: span }, () => String(Math.floor(Math.random() * 10)));
    setItems(next);
    setAnswer("");
    setPhase("show");
    window.setTimeout(() => setPhase("recall"), 1800 + span * 250);
  }

  async function grade() {
    const typed = answer.replace(/\s+/g, "").split("");
    const hits = items.filter((d, i) => typed[i] === d).length;
    const accuracy = Math.round((hits / items.length) * 100);
    setScore(accuracy);
    await store.addDrillResult({
      id: uid(),
      drill: "chunking",
      level,
      score: hits,
      accuracy,
      durationSec: 0,
      createdAt: new Date().toISOString(),
      detail: `Recalled ${hits} of ${items.length} items`,
    });
    await store.recordMastery("chunking", level, accuracy >= 80);
    await store.touch("drill");
    setPhase("done");
  }

  return (
    <div className="stack">
      <p className="muted">Practice chunking, a memory strategy. Level {level} · span {span}.</p>
      <div className="chips">
        {unlocked.map((n) => (
          <button key={n} type="button" className={`chip ${n === level ? "on" : ""}`} onClick={() => setLevel(n)}>
            L{n}
          </button>
        ))}
      </div>
      <p className="muted">{progress.days}/{progress.needed} mastery days</p>
      {phase === "tip" && (
        <>
          <h1>Chunking span</h1>
          {CHUNK_TIPS.map((tip) => (
            <p key={tip}>{tip}</p>
          ))}
          <Button block onClick={start}>
            Show the string
          </Button>
        </>
      )}
      {phase === "show" && (
        <>
          <h1>Hold this</h1>
          <p className="stroop-word">{items.join(" ")}</p>
        </>
      )}
      {phase === "recall" && (
        <>
          <h1>Write the string</h1>
          <Field label="Digits in order, spaces optional">
            <input value={answer} onChange={(e) => setAnswer(e.target.value)} inputMode="numeric" />
          </Field>
          <Button block onClick={() => void grade()}>
            Check
          </Button>
        </>
      )}
      {phase === "done" && (
        <>
          <h1>{score}%</h1>
          <p>You recalled a {span}-item string at {score}% in order.</p>
          <Button block onClick={onClose}>
            Done
          </Button>
        </>
      )}
    </div>
  );
}

export function FocusSprint({ onClose }: { onClose: () => void }) {
  const { store, level, setLevel, unlocked } = useDrillLevel("focus", 4);
  const minutes = [5, 10, 15, 25][level - 1] ?? 5;
  const passage = PASSAGES[(level - 1) % PASSAGES.length] ?? PASSAGES[0];
  const [left, setLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  const [interruptions, setInterruptions] = useState(0);
  const [recall, setRecall] = useState("");
  const [phase, setPhase] = useState<"setup" | "run" | "recall" | "done">("setup");

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setLeft((n) => {
        if (n <= 1) {
          setRunning(false);
          setPhase("recall");
          return 0;
        }
        return n - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  async function finish() {
    const words = recall.trim().split(/\s+/).filter(Boolean).length;
    const accuracy = Math.min(100, Math.round((words / 40) * 100));
    await store.addDrillResult({
      id: uid(),
      drill: "focus",
      level,
      score: words,
      accuracy,
      durationSec: minutes * 60,
      createdAt: new Date().toISOString(),
      detail: `${interruptions} interruptions`,
    });
    await store.recordMastery("focus", level, accuracy >= 80 && interruptions <= 2);
    await store.touch("drill");
    setPhase("done");
  }

  return (
    <div className="stack">
      <p className="muted">Build a habit of uninterrupted reading. This timer does not claim to increase brain capacity.</p>
      {phase === "setup" && (
        <>
          <div className="chips">
            {unlocked.map((n) => (
              <button key={n} type="button" className={`chip ${n === level ? "on" : ""}`} onClick={() => { setLevel(n); setLeft(([5, 10, 15, 25][n - 1] ?? 5) * 60); }}>
                {[5, 10, 15, 25][n - 1]} min
              </button>
            ))}
          </div>
          <p>Read the passage or your own book. Tap if attention breaks.</p>
          <Button block onClick={() => { setPhase("run"); setRunning(true); setLeft(minutes * 60); }}>
            Start {minutes}-minute sprint
          </Button>
        </>
      )}
      {phase === "run" && (
        <>
          <h1>{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</h1>
          <div className="card passage">{passage.text}</div>
          <Button variant="secondary" block onClick={() => setInterruptions((n) => n + 1)}>
            I got interrupted ({interruptions})
          </Button>
        </>
      )}
      {phase === "recall" && (
        <>
          <h1>60-second recall</h1>
          <Field label="What do you remember?">
            <textarea value={recall} onChange={(e) => setRecall(e.target.value)} />
          </Field>
          <Button block onClick={() => void finish()}>
            Save sprint
          </Button>
        </>
      )}
      {phase === "done" && (
        <>
          <h1>Sprint logged</h1>
          <p>{interruptions} interruptions noted. Recall length is a practice signal, not a capacity score.</p>
          <Button block onClick={onClose}>Done</Button>
        </>
      )}
    </div>
  );
}

export function PalaceDrill({ onClose }: { onClose: () => void }) {
  const { store, level } = useDrillLevel("palace", 4);
  const count = 4 + level;
  const palace = store.palaces[0];
  const [place, setPlace] = useState(palace?.placeName ?? "My home");
  const [lociText, setLociText] = useState((palace?.loci ?? ["Front door", "Hall table", "Kitchen sink", "Sofa", "Window", "Desk", "Bed", "Balcony"]).join("\n"));
  const items = useMemo(() => pick(["copper key", "glass lemon", "red violin", "paper boat", "moss stone", "brass bell", "ink bottle", "wool hat"], count), [count]);
  const [phase, setPhase] = useState<"setup" | "place" | "recall" | "done">(palace ? "place" : "setup");
  const [answer, setAnswer] = useState("");
  const loci = lociText.split("\n").map((s) => s.trim()).filter(Boolean);

  async function savePalace() {
    await store.savePalace({
      id: palace?.id ?? uid(),
      placeName: place,
      loci,
      updatedAt: new Date().toISOString(),
    });
    setPhase("place");
  }

  async function grade() {
    const typed = answer.split("\n").map((s) => s.trim().toLowerCase()).filter(Boolean);
    const hits = items.filter((item, i) => typed[i] === item).length;
    const accuracy = Math.round((hits / items.length) * 100);
    await store.addDrillResult({
      id: uid(),
      drill: "palace",
      level,
      score: hits,
      accuracy,
      durationSec: 0,
      createdAt: new Date().toISOString(),
    });
    await store.recordMastery("palace", level, accuracy >= 80);
    await store.touch("drill");
    setPhase("done");
  }

  return (
    <div className="stack">
      <p className="muted">Learn a mnemonic technique for lists, names, and steps.</p>
      {phase === "setup" && (
        <>
          <h1>Choose a familiar route</h1>
          <Field label="Place">
            <input value={place} onChange={(e) => setPlace(e.target.value)} />
          </Field>
          <Field label="Loci, one per line, in walking order">
            <textarea value={lociText} onChange={(e) => setLociText(e.target.value)} />
          </Field>
          <Button block disabled={loci.length < count} onClick={() => void savePalace()}>
            Save route
          </Button>
        </>
      )}
      {phase === "place" && (
        <>
          <h1>Place vivid images</h1>
          {items.map((item, i) => (
            <div className="card" key={item}>
              <strong>{loci[i] ?? `Locus ${i + 1}`}</strong>
              <p>See a {item} doing something odd here.</p>
            </div>
          ))}
          <Button block onClick={() => setPhase("recall")}>
            Walk the route from memory
          </Button>
        </>
      )}
      {phase === "recall" && (
        <>
          <h1>Recall in order</h1>
          <Field label="One item per line">
            <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} />
          </Field>
          <Button block onClick={() => void grade()}>Check order</Button>
        </>
      )}
      {phase === "done" && (
        <>
          <h1>Route saved</h1>
          <p>You practiced ordered recall with the method of loci.</p>
          <Button block onClick={onClose}>Done</Button>
        </>
      )}
    </div>
  );
}

export function NamesDrill({ onClose }: { onClose: () => void }) {
  const { store, level } = useDrillLevel("names", 4);
  const count = 3 + level;
  const people = useMemo(() => pick(NAME_BANK, count), [count]);
  const [phase, setPhase] = useState<"study" | "wait" | "quiz" | "done">("study");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (phase !== "wait") return;
    const id = window.setTimeout(() => setPhase("quiz"), 8000);
    return () => window.clearTimeout(id);
  }, [phase]);

  async function grade() {
    const hits = people.filter((p) => answers[p.name] === p.detail).length;
    const accuracy = Math.round((hits / people.length) * 100);
    setScore(accuracy);
    await store.addDrillResult({
      id: uid(),
      drill: "names",
      level,
      score: hits,
      accuracy,
      durationSec: 0,
      createdAt: new Date().toISOString(),
    });
    await store.recordMastery("names", level, accuracy >= 80);
    await store.touch("drill");
    setPhase("done");
  }

  return (
    <div className="stack">
      <p className="muted">Practice remembering names and details. Scores describe this exercise only.</p>
      {phase === "study" && (
        <>
          <h1>Meet these people</h1>
          {people.map((p) => (
            <div className="card" key={p.name}>
              <strong>{p.name}</strong>
              <p>{p.detail}</p>
            </div>
          ))}
          <Button block onClick={() => setPhase("wait")}>Hide and wait</Button>
        </>
      )}
      {phase === "wait" && <h1>Hold the associations…</h1>}
      {phase === "quiz" && (
        <>
          <h1>Match the detail</h1>
          {people.map((p) => (
            <Field key={p.name} label={p.name}>
              <select
                value={answers[p.name] ?? ""}
                onChange={(e) => setAnswers((a) => ({ ...a, [p.name]: e.target.value }))}
              >
                <option value="">Choose</option>
                {people.map((opt) => (
                  <option key={opt.detail} value={opt.detail}>
                    {opt.detail}
                  </option>
                ))}
              </select>
            </Field>
          ))}
          <Button block onClick={() => void grade()}>Check</Button>
        </>
      )}
      {phase === "done" && (
        <>
          <h1>{score}%</h1>
          <p>You matched names and details on this drill.</p>
          <Button block onClick={onClose}>Done</Button>
        </>
      )}
    </div>
  );
}

const COLORS = [
  { name: "RED", css: "#c0392b" },
  { name: "BLUE", css: "#2471a3" },
  { name: "GREEN", css: "#1e8449" },
  { name: "GOLD", css: "#b7950b" },
];

export function StroopDrill({ onClose }: { onClose: () => void }) {
  const { store, level } = useDrillLevel("stroop", 4);
  const trials = 8 + level * 2;
  const [index, setIndex] = useState(0);
  const [hits, setHits] = useState(0);
  const [started] = useState(() => Date.now());
  const [done, setDone] = useState(false);
  const word = COLORS[index % COLORS.length] ?? COLORS[0];
  const ink = COLORS[(index + (index % 2 === 0 ? 1 : 0) + level) % COLORS.length] ?? COLORS[1];

  async function answer(name: string) {
    const nextHits = hits + (name === ink.name ? 1 : 0);
    if (index + 1 >= trials) {
      const accuracy = Math.round((nextHits / trials) * 100);
      await store.addDrillResult({
        id: uid(),
        drill: "stroop",
        level,
        score: nextHits,
        accuracy,
        durationSec: Math.round((Date.now() - started) / 1000),
        createdAt: new Date().toISOString(),
      });
      await store.recordMastery("stroop", level, accuracy >= 80);
      await store.touch("drill");
      setHits(nextHits);
      setDone(true);
      return;
    }
    setHits(nextHits);
    setIndex((n) => n + 1);
  }

  if (done) {
    return (
      <div className="stack">
        <h1>{Math.round((hits / trials) * 100)}%</h1>
        <p>Accuracy on this cognitive-control task. Speed and accuracy describe the drill only.</p>
        <Button block onClick={onClose}>Done</Button>
      </div>
    );
  }

  return (
    <div className="stack">
      <p className="muted">Practice cognitive control on this task. Tap the ink color, not the word.</p>
      <p className="muted">Trial {index + 1} of {trials}</p>
      <div className="stroop-word" style={{ color: ink.css }}>{word.name}</div>
      <div className="grid-2">
        {COLORS.map((c) => (
          <Button key={c.name} variant="secondary" onClick={() => void answer(c.name)}>
            {c.name}
          </Button>
        ))}
      </div>
    </div>
  );
}

export function MixedReview({ onClose }: { onClose: () => void }) {
  const store = useStore();
  const items = useMemo(() => {
    const cards = store.cards.slice(0, 4).map((c) => ({ q: c.front, a: c.back }));
    const qs = PASSAGES.flatMap((p) =>
      p.questions.slice(0, 1).map((q) => ({ q: q.q, a: q.options[q.answer] ?? "" })),
    ).slice(0, 4);
    return pick([...cards, ...qs], Math.min(6, cards.length + qs.length));
  }, [store.cards]);
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const [hits, setHits] = useState(0);

  async function mark(ok: boolean) {
    const next = hits + (ok ? 1 : 0);
    if (i + 1 >= items.length) {
      const accuracy = items.length ? Math.round((next / items.length) * 100) : 0;
      await store.addDrillResult({
        id: uid(),
        drill: "mixed",
        level: 1,
        score: next,
        accuracy,
        durationSec: 0,
        createdAt: new Date().toISOString(),
      });
      await store.recordMastery("mixed", 1, accuracy >= 80);
      await store.touch("drill");
      onClose();
      return;
    }
    setHits(next);
    setShow(false);
    setI((n) => n + 1);
  }

  const item = items[i];
  if (!item) {
    return (
      <div className="stack">
        <p>Add a few cards or finish a passage, then mix review here.</p>
        <Button block onClick={onClose}>Done</Button>
      </div>
    );
  }

  return (
    <div className="stack">
      <p className="muted">Mixing topics strengthens discrimination. Item {i + 1} of {items.length}.</p>
      <div className="card">
        <h2>{item.q}</h2>
        {show ? <p>{item.a}</p> : <p className="muted">Recall, then reveal.</p>}
      </div>
      {!show ? (
        <Button block onClick={() => setShow(true)}>Reveal</Button>
      ) : (
        <div className="grid-2">
          <Button variant="secondary" onClick={() => void mark(false)}>Missed</Button>
          <Button onClick={() => void mark(true)}>Got it</Button>
        </div>
      )}
    </div>
  );
}
