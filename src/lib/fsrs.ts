import {
  createEmptyCard,
  fsrs,
  generatorParameters,
  Rating,
  type Card as FsrsCard,
  type Grade,
} from "ts-fsrs";
import type { Card, FsrsState } from "../types";

export { Rating };
export type { Grade };

export function schedulerFor(desiredRetention: number) {
  const retention = Math.min(0.95, Math.max(0.8, desiredRetention));
  return fsrs(
    generatorParameters({
      request_retention: retention,
      enable_fuzz: true,
      enable_short_term: true,
    }),
  );
}

export function emptyFsrs(now = new Date()): FsrsState {
  return serializeCard(createEmptyCard(now));
}

export function serializeCard(card: FsrsCard): FsrsState {
  return {
    due: new Date(card.due).toISOString(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsed_days,
    scheduled_days: card.scheduled_days,
    learning_steps: card.learning_steps,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.last_review
      ? new Date(card.last_review).toISOString()
      : undefined,
  };
}

export function deserializeCard(state: FsrsState): FsrsCard {
  return {
    due: new Date(state.due),
    stability: state.stability,
    difficulty: state.difficulty,
    elapsed_days: state.elapsed_days,
    scheduled_days: state.scheduled_days,
    learning_steps: state.learning_steps,
    reps: state.reps,
    lapses: state.lapses,
    state: state.state,
    last_review: state.last_review ? new Date(state.last_review) : undefined,
  };
}

export function isDue(card: Card, now = new Date()): boolean {
  return new Date(card.fsrs.due).getTime() <= now.getTime();
}

export function previewIntervals(
  card: Card,
  desiredRetention: number,
  now = new Date(),
): Record<Grade, { due: string; scheduledDays: number; label: string }> {
  const scheduler = schedulerFor(desiredRetention);
  const preview = scheduler.repeat(deserializeCard(card.fsrs), now);
  const grades: Grade[] = [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy];
  const out = {} as Record<
    Grade,
    { due: string; scheduledDays: number; label: string }
  >;
  for (const grade of grades) {
    const next = preview[grade].card;
    out[grade] = {
      due: new Date(next.due).toISOString(),
      scheduledDays: next.scheduled_days,
      label: formatInterval(now, new Date(next.due)),
    };
  }
  return out;
}

export function applyRating(
  card: Card,
  rating: Grade,
  desiredRetention: number,
  now = new Date(),
): { card: Card; elapsedDays: number } {
  const scheduler = schedulerFor(desiredRetention);
  const result = scheduler.next(deserializeCard(card.fsrs), now, rating);
  return {
    card: { ...card, fsrs: serializeCard(result.card) },
    elapsedDays: result.log.elapsed_days,
  };
}

export function formatInterval(from: Date, to: Date): string {
  const ms = Math.max(0, to.getTime() - from.getTime());
  const minutes = Math.round(ms / 60_000);
  if (minutes < 60) return `${Math.max(1, minutes)}m`;
  const hours = Math.round(minutes / 60);
  if (hours < 36) return `${hours}h`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d`;
  const months = Math.round(days / 30);
  return `${months}mo`;
}

export function interleaveCards(cards: Card[]): Card[] {
  const groups = new Map<string, Card[]>();
  for (const card of cards) {
    const key = card.sourceId ?? card.passageId ?? "misc";
    const list = groups.get(key) ?? [];
    list.push(card);
    groups.set(key, list);
  }
  const queues = [...groups.values()].map((list) =>
    [...list].sort(
      (a, b) => new Date(a.fsrs.due).getTime() - new Date(b.fsrs.due).getTime(),
    ),
  );
  const mixed: Card[] = [];
  let added = true;
  while (added) {
    added = false;
    for (const queue of queues) {
      const next = queue.shift();
      if (next) {
        mixed.push(next);
        added = true;
      }
    }
  }
  return mixed;
}
