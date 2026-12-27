import type { KeyIdea, KeyIdeaMark } from "../types";

export function scoreKeyIdeas(ideas: KeyIdea[]): number {
  if (ideas.length === 0) return 0;
  const points = ideas.reduce((sum, idea) => {
    if (idea.mark === "recalled") return sum + 1;
    if (idea.mark === "partly") return sum + 0.5;
    return sum;
  }, 0);
  return Math.round((points / ideas.length) * 100);
}

export function scoreQuestions(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

export function passagePassed(keyIdeaScore: number, questionScore: number): boolean {
  return keyIdeaScore >= 80 && questionScore >= 80;
}

export function nextMark(mark: KeyIdeaMark): KeyIdeaMark {
  if (mark === "missed") return "partly";
  if (mark === "partly") return "recalled";
  return "missed";
}

export function headingToQuestion(heading: string): string {
  const clean = heading.trim().replace(/[.:]+$/, "");
  if (!clean) return "What is the main point of this section?";
  if (/^(why|how|what|when|who|where)\b/i.test(clean)) {
    return clean.endsWith("?") ? clean : `${clean}?`;
  }
  return `What does “${clean}” explain?`;
}

export function coverageHint(recallText: string, keyIdeas: string[]): string[] {
  const hay = recallText.toLowerCase();
  return keyIdeas.filter((idea) => {
    const tokens = idea
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length > 4);
    if (tokens.length === 0) return false;
    const hits = tokens.filter((t) => hay.includes(t)).length;
    return hits / tokens.length < 0.34;
  });
}
