import { useState } from "react";
import { Button, Field, Scale } from "../components/ui";
import { emptyFsrs } from "../lib/fsrs";
import { uid } from "../lib/dates";
import { nextMark, passagePassed, scoreKeyIdeas, scoreQuestions } from "../lib/scoring";
import { useStore } from "../state/store";
import type { Card, KeyIdea, Passage } from "../types";

export function PassageDrill({
  passage,
  onClose,
}: {
  passage: Passage;
  onClose: () => void;
}) {
  const store = useStore();
  const [step, setStep] = useState(0);
  const [guess, setGuess] = useState("");
  const [recall, setRecall] = useState("");
  const [confidence, setConfidence] = useState(3);
  const [ideas, setIdeas] = useState<KeyIdea[]>(
    passage.keyIdeas.map((text) => ({ text, mark: "missed" })),
  );
  const [answers, setAnswers] = useState<number[]>(passage.questions.map(() => -1));
  const [explain, setExplain] = useState("");
  const [result, setResult] = useState<{ key: number; q: number; cards: number } | null>(null);

  async function finish() {
    const key = scoreKeyIdeas(ideas);
    const correct = answers.filter((a, i) => a === passage.questions[i]?.answer).length;
    const q = scoreQuestions(correct, passage.questions.length);
    await store.addRecall({
      id: uid(),
      passageId: passage.id,
      kind: "immediate",
      text: recall,
      confidence,
      keyIdeas: ideas,
      score: key,
      createdAt: new Date().toISOString(),
    });
    await store.addExplanation({
      id: uid(),
      passageId: passage.id,
      mainPoint: explain,
      why: "",
      connection: "",
      synthesis: explain,
      application: "",
    });
    await store.addPassageAttempt({
      id: uid(),
      passageId: passage.id,
      level: passage.level,
      keyIdeaScore: key,
      questionScore: q,
      createdAt: new Date().toISOString(),
    });
    const missed = ideas.filter((idea) => idea.mark !== "recalled");
    const cards: Card[] = missed.map((idea) => ({
      id: uid(),
      passageId: passage.id,
      type: "qa",
      front: `${passage.title}: ${idea.text}?`,
      back: idea.text,
      fsrs: emptyFsrs(),
      createdAt: new Date().toISOString(),
    }));
    if (cards.length) await store.upsertCards(cards);
    await store.recordMastery("passage", passage.level, passagePassed(key, q));
    await store.touch("passage");
    setResult({ key, q, cards: cards.length });
    setStep(6);
  }

  return (
    <div className="stack">
      {step === 0 && (
        <>
          <p className="muted">Level {passage.level} · {passage.topic}</p>
          <h1>{passage.title}</h1>
          <Field label={passage.preQuestion}>
            <textarea value={guess} onChange={(e) => setGuess(e.target.value)} placeholder="Guess before you read" />
          </Field>
          <Button block onClick={() => setStep(1)}>
            Read the passage
          </Button>
        </>
      )}
      {step === 1 && (
        <>
          <h1>{passage.title}</h1>
          <div className="card passage">{passage.text}</div>
          <Button block onClick={() => setStep(2)}>
            Hide text and recall
          </Button>
        </>
      )}
      {step === 2 && (
        <>
          <h1>Blank-page recall</h1>
          <p className="muted">Write everything you remember. Your earlier guess was: {guess || "—"}</p>
          <Field label="Recall">
            <textarea value={recall} onChange={(e) => setRecall(e.target.value)} />
          </Field>
          <Scale value={confidence} onChange={setConfidence} low="Unsure" high="Sure" />
          <Button block disabled={!recall.trim()} onClick={() => setStep(3)}>
            Grade key ideas
          </Button>
        </>
      )}
      {step === 3 && (
        <>
          <h1>Key ideas</h1>
          <p className="muted">Tap to mark Missed → Partly → Recalled. Score {scoreKeyIdeas(ideas)}%.</p>
          {ideas.map((idea, i) => (
            <button
              key={idea.text}
              type="button"
              className="list-btn"
              onClick={() =>
                setIdeas((rows) =>
                  rows.map((row, idx) => (idx === i ? { ...row, mark: nextMark(row.mark) } : row)),
                )
              }
            >
              <strong>{idea.text}</strong>
              <span className="muted">{idea.mark}</span>
            </button>
          ))}
          <Button block onClick={() => setStep(4)}>
            Comprehension questions
          </Button>
        </>
      )}
      {step === 4 && (
        <>
          <h1>Questions</h1>
          {passage.questions.map((q, qi) => (
            <div className="card" key={q.q}>
              <strong>{q.q}</strong>
              <div className="stack" style={{ marginTop: 8 }}>
                {q.options.map((opt, oi) => (
                  <button
                    key={opt}
                    type="button"
                    className={`chip ${answers[qi] === oi ? "on" : ""}`}
                    onClick={() =>
                      setAnswers((rows) => rows.map((v, i) => (i === qi ? oi : v)))
                    }
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <Button block disabled={answers.some((a) => a < 0)} onClick={() => setStep(5)}>
            Explain the passage
          </Button>
        </>
      )}
      {step === 5 && (
        <>
          <h1>In your own words</h1>
          <Field label="What is the main point, and why does it hold?">
            <textarea value={explain} onChange={(e) => setExplain(e.target.value)} />
          </Field>
          <Button block disabled={!explain.trim()} onClick={() => void finish()}>
            Save and make cards from misses
          </Button>
        </>
      )}
      {step === 6 && result && (
        <>
          <h1>Practice saved</h1>
          <p>
            Key ideas {result.key}% · Questions {result.q}%.
          </p>
          <p className="muted">
            {passagePassed(result.key, result.q)
              ? "This run met the 80% criterion. Mastery still needs the same criterion on a second day."
              : result.cards > 0
                ? "Missed ideas were turned into review cards. Try another passage at this level."
                : "This run was below the 80% question criterion. Try another passage at this level."}
          </p>
          <Button block onClick={onClose}>
            Done
          </Button>
        </>
      )}
    </div>
  );
}
