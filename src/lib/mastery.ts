import type { Mastery } from "../types";

export const MASTERY_DAYS_REQUIRED = 2;

export function masteryKey(skillId: string, level: number): string {
  return `${skillId}::${level}`;
}

export function findMastery(
  records: Mastery[],
  skillId: string,
  level: number,
): Mastery | undefined {
  return records.find((m) => m.skillId === skillId && m.level === level);
}

export function isMastered(
  records: Mastery[],
  skillId: string,
  level: number,
): boolean {
  const rec = findMastery(records, skillId, level);
  return Boolean(rec?.masteredAt) || (rec?.passesByDay.length ?? 0) >= MASTERY_DAYS_REQUIRED;
}

export function isLevelUnlocked(
  records: Mastery[],
  skillId: string,
  level: number,
): boolean {
  if (level <= 1) return true;
  return isMastered(records, skillId, level - 1);
}

export function recordCriterion(
  records: Mastery[],
  skillId: string,
  level: number,
  day: string,
  passed: boolean,
  nowIso: string,
): Mastery[] {
  if (!passed) return records;
  const existing = findMastery(records, skillId, level);
  const days = new Set(existing?.passesByDay ?? []);
  days.add(day);
  const passesByDay = [...days].sort();
  const masteredAt =
    existing?.masteredAt ??
    (passesByDay.length >= MASTERY_DAYS_REQUIRED ? nowIso : undefined);
  const next: Mastery = { skillId, level, passesByDay, masteredAt };
  if (!existing) return [...records, next];
  return records.map((m) =>
    m.skillId === skillId && m.level === level ? next : m,
  );
}

export function masteryProgress(
  records: Mastery[],
  skillId: string,
  level: number,
): { days: number; needed: number; mastered: boolean } {
  const rec = findMastery(records, skillId, level);
  const days = rec?.passesByDay.length ?? 0;
  return {
    days,
    needed: MASTERY_DAYS_REQUIRED,
    mastered: isMastered(records, skillId, level),
  };
}

export const MASTERY_EXPLAINER =
  "A level is mastered only after you meet its accuracy criterion on two separate days. One strong run is useful practice, but it does not unlock the next level. Missed items come back as targeted review.";
