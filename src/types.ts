export type ThemePref = "system" | "light" | "dark";
export type SourceType = "book" | "article" | "chapter" | "document" | "course";
export type SourceStatus = "reading" | "finished";
export type CardType = "qa" | "cloze" | "why" | "list";
export type RecallKind = "immediate" | "1d" | "7d" | "30d";
export type KeyIdeaMark = "recalled" | "partly" | "missed";
export type DrillId =
  | "chunking"
  | "focus"
  | "palace"
  | "names"
  | "stroop"
  | "mixed";
export type TabId = "today" | "read" | "sharpen" | "ready";
export type BreathMode = "sigh" | "box";

export interface Source {
  id: string;
  title: string;
  author: string;
  type: SourceType;
  status: SourceStatus;
  coverColor: string;
  createdAt: string;
}

export interface PreQuestion {
  q: string;
  guess: string;
}

export interface Session {
  id: string;
  sourceId: string;
  section: string;
  headings: string[];
  preQuestions: PreQuestion[];
  pastedText: string;
  startedAt: string;
  completedAt?: string;
  durationSec: number;
  focusInterruptions: number;
}

export interface KeyIdea {
  text: string;
  mark: KeyIdeaMark;
}

export interface Recall {
  id: string;
  sessionId?: string;
  passageId?: string;
  sourceId?: string;
  kind: RecallKind;
  text: string;
  confidence: number;
  keyIdeas: KeyIdea[];
  score: number;
  createdAt: string;
}

export interface Explanation {
  id: string;
  sessionId?: string;
  passageId?: string;
  mainPoint: string;
  why: string;
  connection: string;
  synthesis: string;
  application: string;
}

export interface FsrsState {
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: string;
}

export interface Card {
  id: string;
  sourceId?: string;
  passageId?: string;
  type: CardType;
  front: string;
  back: string;
  fsrs: FsrsState;
  createdAt: string;
}

export interface ReviewLog {
  id: string;
  cardId: string;
  rating: 1 | 2 | 3 | 4;
  reviewedAt: string;
  elapsedDays: number;
}

export interface PassageQuestion {
  q: string;
  options: string[];
  answer: number;
  kind: "detail" | "main" | "inference";
}

export interface Passage {
  id: string;
  level: 1 | 2 | 3;
  topic: string;
  title: string;
  text: string;
  keyIdeas: string[];
  questions: PassageQuestion[];
  preQuestion: string;
}

export interface DrillResult {
  id: string;
  drill: DrillId;
  level: number;
  score: number;
  accuracy: number;
  durationSec: number;
  createdAt: string;
  detail?: string;
}

export interface Readiness {
  date: string;
  sleepHours: number;
  sleepQuality: number;
  movementMin: number;
  mood: number;
  energy: number;
  stress: number;
  focus: number;
  phoneAway: boolean;
}

export interface MoodLog {
  id: string;
  createdAt: string;
  mood: number;
  energy: number;
  stress: number;
  note: string;
}

export interface Reframe {
  id: string;
  situation: string;
  thought: string;
  feeling: string;
  evidenceFor: string;
  evidenceAgainst: string;
  balanced: string;
  nextAction: string;
  createdAt: string;
}

export interface Journal {
  id: string;
  kind: "gratitude" | "expressive";
  items: string[];
  text: string;
  createdAt: string;
}

export interface Mastery {
  skillId: string;
  level: number;
  passesByDay: string[];
  masteredAt?: string;
}

export interface Palace {
  id: string;
  placeName: string;
  loci: string[];
  updatedAt: string;
}

export interface PassageAttempt {
  id: string;
  passageId: string;
  level: number;
  keyIdeaScore: number;
  questionScore: number;
  createdAt: string;
}

export interface ActivityDay {
  date: string;
  kinds: string[];
}

export interface Settings {
  id: "app";
  theme: ThemePref;
  desiredRetention: number;
  dailyGoalDays: number;
  routineLength: "short" | "standard";
  onboardingDone: boolean;
  lastExportAt?: string;
  installHintDismissed: boolean;
}

export interface BackupPayload {
  schemaVersion: 1;
  app: "RecallPath";
  exportedAt: string;
  stores: {
    sources: Source[];
    sessions: Session[];
    recalls: Recall[];
    explanations: Explanation[];
    cards: Card[];
    reviewLogs: ReviewLog[];
    drillResults: DrillResult[];
    readiness: Readiness[];
    moods: MoodLog[];
    reframes: Reframe[];
    journals: Journal[];
    mastery: Mastery[];
    palaces: Palace[];
    passageAttempts: PassageAttempt[];
    activity: ActivityDay[];
    settings: Settings[];
  };
}

export const STORE_NAMES = [
  "sources",
  "sessions",
  "recalls",
  "explanations",
  "cards",
  "reviewLogs",
  "drillResults",
  "readiness",
  "moods",
  "reframes",
  "journals",
  "mastery",
  "palaces",
  "passageAttempts",
  "activity",
  "settings",
] as const;

export type StoreName = (typeof STORE_NAMES)[number];
