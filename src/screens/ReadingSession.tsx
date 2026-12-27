import { useState } from "react";
import { Button, Field, Scale } from "../components/ui";
import { emptyFsrs } from "../lib/fsrs";
import { uid } from "../lib/dates";
import { headingToQuestion, nextMark, scoreKeyIdeas } from "../lib/scoring";
import { useStore } from "../state/store";
import type { Card, CardType, KeyIdea, PreQuestion, Source } from "../types";

const STEPS = [
  "Survey",
  "Questions",
  "Read",
  "Recall",
  "Confidence",
  "Explain",
  "Check",
  "Synthesis",
  "Cards",
];

export function ReadingSession({
  source,
  onClose,
}: {
  source: Source;
  onClose: () => void;
}) {
  const store = useStore();
  const [step, setStep] = useState(0);
  const [section, setSection] = useState("");
  const [headingsText, setHeadingsText] = useState("");
  const [preQuestions, setPreQuestions] = useState<PreQuestion[]>([]);
  const [pastedText, setPastedText] = useState("");
  const [phoneAway, setPhoneAway] = useState(false);
  const [timerOn, setTimerOn] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [recallText, setRecallText] = useState("");
  const [confidence, setConfidence] = useState(3);
  const [mainPoint, setMainPoint] = useState("");
  const [why, setWhy] = useState("");
  const [connection, setConnection] = useState("");
  const [ideasText, setIdeasText] = useState("");
  const [ideas, setIdeas] = useState<KeyIdea[]>([]);
  const [synthesis, setSynthesis] = useState("");
  const [application, setApplication] = useState("");
  const [sessionId] = useState(() => uid());
  const [startedAt] = useState(() => new Date().toISOString());

  const headings = headingsText
    .split("\n")
    .map((h) => h.trim())
    .filter(Boolean);

  function startQuestions() {
    setPreQuestions(
      (headings.length ? headings : [section || source.title]).map((h) => ({
        q: headingToQuestion(h),
        guess: "",
      })),
    );
    setStep(1);
  }

  function startRead() {
    setPhoneAway(true);
    setStep(2);
  }

  function beginTimer() {
    setPhoneAway(false);
    setTimerOn(true);
    const id = window.setInterval(() => setSeconds((n) => n + 1), 1000);
    window.setTimeout(() => undefined, 0);
    (window as unknown as { __rpTimer?: number }).__rpTimer = id;
  }

  function stopTimer() {
    const id = (window as unknown as { __rpTimer?: number }).__rpTimer;
    if (id) window.clearInterval(id);
    setTimerOn(false);
  }

  function buildIdeas() {
    const lines = ideasText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    setIdeas(lines.map((text) => ({ text, mark: "missed" as const })));
    setStep(6);
  }

  async function finishCards(makeCards: boolean) {
    stopTimer();
    const score = scoreKeyIdeas(ideas);
    await store.upsertSession({
      id: sessionId,
      sourceId: source.id,
      section: section || source.title,
      headings,
      preQuestions,
      pastedText,
      startedAt,
      completedAt: new Date().toISOString(),
      durationSec: seconds,
      focusInterruptions: 0,
    });
    await store.addRecall({
      id: uid(),
      sessionId,
      sourceId: source.id,
      kind: "immediate",
      text: recallText,
      confidence,
      keyIdeas: ideas,
      score,
      createdAt: new Date().toISOString(),
    });
    await store.addExplanation({
      id: uid(),
      sessionId,
      mainPoint,
      why,
      connection,
      synthesis,
      application,
    });
    if (makeCards) {
      const cards: Card[] = ideas
        .filter((idea) => idea.mark !== "recalled")
        .map((idea) => ({
          id: uid(),
          sourceId: source.id,
          type: "qa" as CardType,
          front: `What did “${section || source.title}” say about: ${idea.text}?`,
          back: idea.text,
          fsrs: emptyFsrs(),
          createdAt: new Date().toISOString(),
        }));
      if (synthesis.trim()) {
        cards.push({
          id: uid(),
          sourceId: source.id,
          type: "why",
          front: `Explain in your own words: ${section || source.title}`,
          back: synthesis,
          fsrs: emptyFsrs(),
          createdAt: new Date().toISOString(),
        });
      }
      if (cards.length) await store.upsertCards(cards);
    }
    await store.touch("read");
    onClose();
  }

  return (
    <div className="stack">
      <div className="stepper" aria-hidden="true">
        {STEPS.map((label, i) => (
          <span key={label} className={i <= step ? "on" : ""} />
        ))}
      </div>
      <p className="muted">
        Step {step + 1} of {STEPS.length}: {STEPS[step]}
      </p>

      {step === 0 && (
        <>
          <h1>Survey</h1>
          <p className="muted">Scan the title, headings, and any summary for about a minute.</p>
          <Field label="Section or chapter">
            <input value={section} onChange={(e) => setSection(e.target.value)} placeholder="Chapter 3 · Attention" />
          </Field>
          <Field label="Headings, one per line">
            <textarea value={headingsText} onChange={(e) => setHeadingsText(e.target.value)} placeholder={"Why attention fails\nWhat working memory holds"} />
          </Field>
          <Button block onClick={startQuestions}>
            Next: turn headings into questions
          </Button>
        </>
      )}

      {step === 1 && (
        <>
          <h1>Pre-questions</h1>
          <p className="muted">Guess before you read. A wrong guess still helps later recall.</p>
          {preQuestions.map((pq, i) => (
            <div className="card" key={pq.q}>
              <Field label={pq.q}>
                <textarea
                  value={pq.guess}
                  onChange={(e) =>
                    setPreQuestions((rows) =>
                      rows.map((row, idx) => (idx === i ? { ...row, guess: e.target.value } : row)),
                    )
                  }
                />
              </Field>
            </div>
          ))}
          <Button block onClick={startRead}>
            Next: read the chunk
          </Button>
        </>
      )}

      {step === 2 && (
        <>
          <h1>Read</h1>
          {phoneAway ? (
            <div className="banner">
              Put the phone down if you are reading a paper book. Silence notifications. Nearby-phone effects are unsettled; uninterrupted attention is still the practical goal.
              <div style={{ marginTop: 10 }}>
                <Button onClick={beginTimer}>I am ready to read</Button>
              </div>
            </div>
          ) : (
            <>
              <p className="muted">
                Read with your questions in mind. Optional paste if the text is digital.
                {timerOn ? ` Timer ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}` : ""}
              </p>
              <Field label="Optional pasted text">
                <textarea value={pastedText} onChange={(e) => setPastedText(e.target.value)} />
              </Field>
              <Button
                block
                onClick={() => {
                  stopTimer();
                  setStep(3);
                }}
              >
                Done reading — hide the text
              </Button>
            </>
          )}
        </>
      )}

      {step === 3 && (
        <>
          <h1>Blank-page recall</h1>
          <p className="muted">Write everything you remember, in your own words. Use the keyboard microphone if you prefer to speak.</p>
          <Field label="Recall">
            <textarea value={recallText} onChange={(e) => setRecallText(e.target.value)} />
          </Field>
          <Button block disabled={!recallText.trim()} onClick={() => setStep(4)}>
            Next: rate confidence
          </Button>
        </>
      )}

      {step === 4 && (
        <>
          <h1>Confidence</h1>
          <p className="muted">Rate how well you think you recalled the section, before you check. Familiarity is not the same as recall.</p>
          <Scale value={confidence} onChange={setConfidence} low="Unsure" high="Sure" />
          <Button block onClick={() => setStep(5)}>
            Next: explain it
          </Button>
        </>
      )}

      {step === 5 && (
        <>
          <h1>Self-explanation</h1>
          <Field label="What is the main point?">
            <textarea value={mainPoint} onChange={(e) => setMainPoint(e.target.value)} />
          </Field>
          <Field label="Why does it matter, or why is it true?">
            <textarea value={why} onChange={(e) => setWhy(e.target.value)} />
          </Field>
          <Field label="How does it connect to something you already know?">
            <textarea value={connection} onChange={(e) => setConnection(e.target.value)} />
          </Field>
          <Button block onClick={() => setStep(6)}>
            Next: check against the text
          </Button>
        </>
      )}

      {step === 6 && ideas.length === 0 && (
        <>
          <h1>Check and correct</h1>
          <p className="muted">Reopen the text. List the key ideas, one per line. Then mark each as recalled, partly, or missed.</p>
          {pastedText ? <div className="card passage">{pastedText}</div> : null}
          <Field label="Key ideas from the section">
            <textarea value={ideasText} onChange={(e) => setIdeasText(e.target.value)} />
          </Field>
          <Button block disabled={!ideasText.trim()} onClick={buildIdeas}>
            Mark each idea
          </Button>
        </>
      )}

      {step === 6 && ideas.length > 0 && (
        <>
          <h1>Mark key ideas</h1>
          <p className="muted">Tap a row to cycle Missed → Partly → Recalled. Score {scoreKeyIdeas(ideas)}%.</p>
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
          <Button block onClick={() => setStep(7)}>
            Next: synthesize
          </Button>
        </>
      )}

      {step === 7 && (
        <>
          <h1>Synthesis</h1>
          <Field label="One to three sentences in your own words">
            <textarea value={synthesis} onChange={(e) => setSynthesis(e.target.value)} />
          </Field>
          <Field label="Where will you use this?">
            <textarea value={application} onChange={(e) => setApplication(e.target.value)} />
          </Field>
          <Button block disabled={!synthesis.trim()} onClick={() => setStep(8)}>
            Next: make cards
          </Button>
        </>
      )}

      {step === 8 && (
        <>
          <h1>Keep the missed ideas</h1>
          <p>
            Immediate recall score: <strong>{scoreKeyIdeas(ideas)}%</strong>. Confidence was {confidence}/5.
          </p>
          <p className="muted">
            Cards enter FSRS review. Delayed blank-page recalls will appear after 1, 7, and 30 days.
          </p>
          <Button block onClick={() => void finishCards(true)}>
            Create cards and finish
          </Button>
          <Button variant="secondary" block onClick={() => void finishCards(false)}>
            Finish without cards
          </Button>
        </>
      )}
    </div>
  );
}
