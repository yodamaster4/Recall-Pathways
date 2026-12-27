import { useState } from "react";
import { Button, Field } from "../components/ui";
import { LESSONS } from "../data/lessons";
import { PASSAGES } from "../data/passages";
import { uid } from "../lib/dates";
import { isLevelUnlocked, MASTERY_EXPLAINER, masteryProgress } from "../lib/mastery";
import { useStore } from "../state/store";
import type { Passage, Source, SourceType } from "../types";

const COLORS = ["#1d6b63", "#8a4b2f", "#3d4f8a", "#6b3d5a", "#3f5d3a"];

export function Read({
  onSession,
  onPassage,
  onLesson,
  onReview,
}: {
  onSession: (source: Source) => void;
  onPassage: (passage: Passage) => void;
  onLesson: (id: string) => void;
  onReview: () => void;
}) {
  const store = useStore();
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [type, setType] = useState<SourceType>("book");

  async function addSource() {
    if (!title.trim()) return;
    const source: Source = {
      id: uid(),
      title: title.trim(),
      author: author.trim(),
      type,
      status: "reading",
      coverColor: COLORS[store.sources.length % COLORS.length] ?? COLORS[0],
      createdAt: new Date().toISOString(),
    };
    await store.upsertSource(source);
    setTitle("");
    setAuthor("");
    setAdding(false);
    onSession(source);
  }

  return (
    <div>
      <div className="spread">
        <h1>Read</h1>
        <Button variant="secondary" onClick={onReview}>
          Review
        </Button>
      </div>
      <p className="muted">
        Survey, question, read, recall, explain, check, synthesize. Retrieval and spacing do the lasting work.
      </p>

      <div className="spread" style={{ margin: "12px 0" }}>
        <h2>Your library</h2>
        <Button variant="ghost" onClick={() => setAdding((v) => !v)}>
          {adding ? "Cancel" : "Add"}
        </Button>
      </div>
      {adding && (
        <div className="card stack">
          <Field label="Title">
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field label="Author">
            <input value={author} onChange={(e) => setAuthor(e.target.value)} />
          </Field>
          <Field label="Type">
            <select value={type} onChange={(e) => setType(e.target.value as SourceType)}>
              <option value="book">Book</option>
              <option value="article">Article</option>
              <option value="chapter">Chapter</option>
              <option value="document">Document</option>
              <option value="course">Course note</option>
            </select>
          </Field>
          <Button block onClick={() => void addSource()}>
            Save and start a session
          </Button>
        </div>
      )}
      {store.sources.length === 0 && !adding ? (
        <p className="muted">Log a book or article, or use a practice passage below.</p>
      ) : null}
      {store.sources.map((source) => {
        const sessions = store.sessions.filter((s) => s.sourceId === source.id);
        const cards = store.cards.filter((c) => c.sourceId === source.id);
        return (
          <button
            key={source.id}
            type="button"
            className="list-btn"
            onClick={() => onSession(source)}
          >
            <strong>{source.title}</strong>
            <span className="muted">
              {source.author || source.type} · {sessions.length} session{sessions.length === 1 ? "" : "s"} · {cards.length} cards
            </span>
          </button>
        );
      })}

      <h2 style={{ marginTop: 18 }}>Practice passages</h2>
      <p className="muted">{MASTERY_EXPLAINER}</p>
      {[1, 2, 3].map((level) => {
        const unlocked = isLevelUnlocked(store.mastery, "passage", level);
        const progress = masteryProgress(store.mastery, "passage", level);
        return (
          <div key={level} className="card">
            <div className="spread">
              <strong>Level {level}</strong>
              <span className="muted">
                {unlocked
                  ? progress.mastered
                    ? "Mastered"
                    : `${progress.days}/${progress.needed} days`
                  : "Locked"}
              </span>
            </div>
            {!unlocked ? (
              <p className="muted">Meet the 80% key-idea and question criterion on two separate days at level {level - 1}.</p>
            ) : (
              PASSAGES.filter((p) => p.level === level).map((passage) => (
                <button
                  key={passage.id}
                  type="button"
                  className="list-btn"
                  onClick={() => onPassage(passage)}
                >
                  <strong>{passage.title}</strong>
                  <span className="muted">{passage.topic}</span>
                </button>
              ))
            )}
          </div>
        );
      })}

      <h2>Reading skills</h2>
      {LESSONS.map((lesson) => (
        <button
          key={lesson.id}
          type="button"
          className="list-btn"
          onClick={() => onLesson(lesson.id)}
        >
          <strong>{lesson.title}</strong>
          <span className="muted">{lesson.minutes} min</span>
        </button>
      ))}
    </div>
  );
}
