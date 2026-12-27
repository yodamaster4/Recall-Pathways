import { useMemo, useState } from "react";
import { Button } from "../components/ui";
import { uid } from "../lib/dates";
import { applyRating, interleaveCards, previewIntervals, Rating } from "../lib/fsrs";
import { dueCards } from "../lib/schedule";
import { useStore } from "../state/store";
import type { Card } from "../types";

const LABELS: Record<number, string> = {
  [Rating.Again]: "Again",
  [Rating.Hard]: "Hard",
  [Rating.Good]: "Good",
  [Rating.Easy]: "Easy",
};

export function ReviewSession({ onClose }: { onClose: () => void }) {
  const store = useStore();
  const queue = useMemo(
    () => interleaveCards(dueCards(store.cards)),
    [store.cards],
  );
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(0);
  const card: Card | undefined = queue[index];

  if (!card) {
    return (
      <div className="stack">
        <h1>Reviews clear</h1>
        <p className="muted">
          {done > 0
            ? `You reviewed ${done} card${done === 1 ? "" : "s"}.`
            : "No cards are due right now."}
        </p>
        <Button block onClick={onClose}>
          Done
        </Button>
      </div>
    );
  }

  const current = card;
  const preview = previewIntervals(current, store.settings.desiredRetention);

  async function rate(rating: 1 | 2 | 3 | 4) {
    const result = applyRating(current, rating, store.settings.desiredRetention);
    await store.upsertCards([result.card]);
    await store.addReviewLog({
      id: uid(),
      cardId: current.id,
      rating,
      reviewedAt: new Date().toISOString(),
      elapsedDays: result.elapsedDays,
    });
    await store.touch("review");
    setDone((n) => n + 1);
    setRevealed(false);
    setIndex((n) => n + 1);
  }

  return (
    <div className="stack">
      <p className="muted">
        Card {index + 1} of {queue.length} · interleaved across sources
      </p>
      <div className="card">
        <p className="muted">{card.type === "cloze" ? "Fill the blank" : card.type === "why" ? "Explain why" : card.type === "list" ? "Recall the list" : "Question"}</p>
        <h2>{card.front}</h2>
        {revealed ? (
          <p className="passage">{card.back}</p>
        ) : (
          <p className="muted">Recall the answer before you reveal it.</p>
        )}
      </div>
      {!revealed ? (
        <Button block onClick={() => setRevealed(true)}>
          Reveal
        </Button>
      ) : (
        <div className="grid-2">
          {([Rating.Again, Rating.Hard, Rating.Good, Rating.Easy] as const).map((rating) => (
            <Button
              key={rating}
              variant={rating === Rating.Again ? "secondary" : "primary"}
              onClick={() => void rate(rating)}
            >
              {LABELS[rating]} · {preview[rating].label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
