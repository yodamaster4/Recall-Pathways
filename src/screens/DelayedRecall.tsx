import { useState } from "react";
import { Button, Field, Scale } from "../components/ui";
import { uid } from "../lib/dates";
import { nextMark, scoreKeyIdeas } from "../lib/scoring";
import { latestImmediateScore } from "../lib/schedule";
import { useStore } from "../state/store";
import type { KeyIdea, Session } from "../types";

export function DelayedRecall({
  session,
  kind,
  onClose,
}: {
  session: Session;
  kind: "1d" | "7d" | "30d";
  onClose: () => void;
}) {
  const store = useStore();
  const prior = store.recalls.find(
    (r) => r.sessionId === session.id && r.kind === "immediate",
  );
  const [text, setText] = useState("");
  const [confidence, setConfidence] = useState(3);
  const [ideas, setIdeas] = useState<KeyIdea[]>(
    (prior?.keyIdeas ?? []).map((idea) => ({ text: idea.text, mark: "missed" })),
  );
  const [saved, setSaved] = useState<number | null>(null);
  const immediate = latestImmediateScore(store.recalls, session.id);

  async function save() {
    const score = scoreKeyIdeas(ideas);
    await store.addRecall({
      id: uid(),
      sessionId: session.id,
      sourceId: session.sourceId,
      kind,
      text,
      confidence,
      keyIdeas: ideas,
      score,
      createdAt: new Date().toISOString(),
    });
    await store.touch("delayed");
    setSaved(score);
  }

  if (saved !== null) {
    return (
      <div className="stack">
        <h1>How much do you still remember?</h1>
        <p>
          Immediate recall was {immediate ?? "—"}%. This {kind} recall is {saved}%.
        </p>
        <p className="muted">This comparison is the headline reading-memory measure.</p>
        <Button block onClick={onClose}>
          Done
        </Button>
      </div>
    );
  }

  return (
    <div className="stack">
      <p className="muted">{kind} delayed recall · {session.section}</p>
      <h1>Blank page, again</h1>
      <p className="muted">Write what you still remember from this section. Do not reopen notes first.</p>
      <Field label="Delayed recall">
        <textarea value={text} onChange={(e) => setText(e.target.value)} />
      </Field>
      <Scale value={confidence} onChange={setConfidence} low="Unsure" high="Sure" />
      {ideas.length > 0 && (
        <>
          <p className="muted">After writing, mark the original key ideas.</p>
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
        </>
      )}
      <Button block disabled={!text.trim()} onClick={() => void save()}>
        Save delayed recall
      </Button>
    </div>
  );
}
