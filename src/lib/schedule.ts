import type { Card, Recall, Session } from "../types";
import { daysBetween } from "./dates";
import { isDue } from "./fsrs";

export const DELAYS: Array<{ kind: "1d" | "7d" | "30d"; days: number }> = [
  { kind: "1d", days: 1 },
  { kind: "7d", days: 7 },
  { kind: "30d", days: 30 },
];

export interface DelayedPrompt {
  session: Session;
  kind: "1d" | "7d" | "30d";
  dueOnDay: number;
}

export function dueCards(cards: Card[], now = new Date()): Card[] {
  return cards.filter((card) => isDue(card, now));
}

export function delayedPrompts(
  sessions: Session[],
  recalls: Recall[],
  now = new Date(),
): DelayedPrompt[] {
  const prompts: DelayedPrompt[] = [];
  for (const session of sessions) {
    if (!session.completedAt) continue;
    const age = daysBetween(session.completedAt, now);
    for (const delay of DELAYS) {
      if (age < delay.days) continue;
      const done = recalls.some(
        (r) => r.sessionId === session.id && r.kind === delay.kind,
      );
      if (!done) {
        prompts.push({ session, kind: delay.kind, dueOnDay: delay.days });
      }
    }
  }
  return prompts.sort((a, b) => b.dueOnDay - a.dueOnDay);
}

export function latestImmediateScore(
  recalls: Recall[],
  sessionId: string,
): number | undefined {
  const hits = recalls
    .filter((r) => r.sessionId === sessionId && r.kind === "immediate")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return hits[0]?.score;
}

export function retentionForSession(
  recalls: Recall[],
  sessionId: string,
): Partial<Record<Recall["kind"], number>> {
  const out: Partial<Record<Recall["kind"], number>> = {};
  for (const kind of ["immediate", "1d", "7d", "30d"] as const) {
    const hits = recalls
      .filter((r) => r.sessionId === sessionId && r.kind === kind)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (hits[0]) out[kind] = hits[0].score;
  }
  return out;
}
