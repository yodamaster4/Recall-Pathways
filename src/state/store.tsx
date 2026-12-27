import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  ActivityDay,
  Card,
  DrillResult,
  Explanation,
  Journal,
  Mastery,
  MoodLog,
  Palace,
  PassageAttempt,
  Readiness,
  Recall,
  Reframe,
  ReviewLog,
  Session,
  Settings,
  Source,
} from "../types";
import {
  defaultSettings,
  getAll,
  loadSettings,
  markActivity,
  put,
  putMany,
  requestPersistence,
} from "../lib/db";
import { todayKey } from "../lib/dates";
import { recordCriterion } from "../lib/mastery";

export interface AppData {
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
  settings: Settings;
}

interface StoreValue extends AppData {
  ready: boolean;
  persisted: boolean;
  refresh: () => Promise<void>;
  saveSettings: (patch: Partial<Settings>) => Promise<void>;
  upsertSource: (source: Source) => Promise<void>;
  upsertSession: (session: Session) => Promise<void>;
  addRecall: (recall: Recall) => Promise<void>;
  addExplanation: (explanation: Explanation) => Promise<void>;
  upsertCards: (cards: Card[]) => Promise<void>;
  addReviewLog: (log: ReviewLog) => Promise<void>;
  addDrillResult: (result: DrillResult) => Promise<void>;
  saveReadiness: (row: Readiness) => Promise<void>;
  addMood: (row: MoodLog) => Promise<void>;
  addReframe: (row: Reframe) => Promise<void>;
  addJournal: (row: Journal) => Promise<void>;
  savePalace: (row: Palace) => Promise<void>;
  addPassageAttempt: (row: PassageAttempt) => Promise<void>;
  recordMastery: (
    skillId: string,
    level: number,
    passed: boolean,
  ) => Promise<void>;
  touch: (kind: string) => Promise<void>;
}

const StoreContext = createContext<StoreValue | null>(null);

const empty: AppData = {
  sources: [],
  sessions: [],
  recalls: [],
  explanations: [],
  cards: [],
  reviewLogs: [],
  drillResults: [],
  readiness: [],
  moods: [],
  reframes: [],
  journals: [],
  mastery: [],
  palaces: [],
  passageAttempts: [],
  activity: [],
  settings: defaultSettings(),
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(empty);
  const [ready, setReady] = useState(false);
  const [persisted, setPersisted] = useState(false);

  const refresh = useCallback(async () => {
    const [
      sources,
      sessions,
      recalls,
      explanations,
      cards,
      reviewLogs,
      drillResults,
      readiness,
      moods,
      reframes,
      journals,
      mastery,
      palaces,
      passageAttempts,
      activity,
      settings,
    ] = await Promise.all([
      getAll<Source>("sources"),
      getAll<Session>("sessions"),
      getAll<Recall>("recalls"),
      getAll<Explanation>("explanations"),
      getAll<Card>("cards"),
      getAll<ReviewLog>("reviewLogs"),
      getAll<DrillResult>("drillResults"),
      getAll<Readiness>("readiness"),
      getAll<MoodLog>("moods"),
      getAll<Reframe>("reframes"),
      getAll<Journal>("journals"),
      getAll<Mastery>("mastery"),
      getAll<Palace>("palaces"),
      getAll<PassageAttempt>("passageAttempts"),
      getAll<ActivityDay>("activity"),
      loadSettings(),
    ]);
    setData({
      sources,
      sessions,
      recalls,
      explanations,
      cards,
      reviewLogs,
      drillResults,
      readiness,
      moods,
      reframes,
      journals,
      mastery,
      palaces,
      passageAttempts,
      activity,
      settings,
    });
  }, []);

  useEffect(() => {
    void (async () => {
      await refresh();
      const ok = await requestPersistence();
      setPersisted(ok);
      setReady(true);
    })();
  }, [refresh]);

  const touch = useCallback(
    async (kind: string) => {
      await markActivity(kind, todayKey());
      await refresh();
    },
    [refresh],
  );

  const value = useMemo<StoreValue>(
    () => ({
      ...data,
      ready,
      persisted,
      refresh,
      touch,
      saveSettings: async (patch) => {
        const next = { ...data.settings, ...patch, id: "app" as const };
        await put("settings", next);
        await refresh();
      },
      upsertSource: async (source) => {
        await put("sources", source);
        await refresh();
      },
      upsertSession: async (session) => {
        await put("sessions", session);
        await refresh();
      },
      addRecall: async (recall) => {
        await put("recalls", recall);
        await refresh();
      },
      addExplanation: async (explanation) => {
        await put("explanations", explanation);
        await refresh();
      },
      upsertCards: async (cards) => {
        await putMany("cards", cards);
        await refresh();
      },
      addReviewLog: async (log) => {
        await put("reviewLogs", log);
        await refresh();
      },
      addDrillResult: async (result) => {
        await put("drillResults", result);
        await refresh();
      },
      saveReadiness: async (row) => {
        await put("readiness", row);
        await refresh();
      },
      addMood: async (row) => {
        await put("moods", row);
        await refresh();
      },
      addReframe: async (row) => {
        await put("reframes", row);
        await refresh();
      },
      addJournal: async (row) => {
        await put("journals", row);
        await refresh();
      },
      savePalace: async (row) => {
        await put("palaces", row);
        await refresh();
      },
      addPassageAttempt: async (row) => {
        await put("passageAttempts", row);
        await refresh();
      },
      recordMastery: async (skillId, level, passed) => {
        const next = recordCriterion(
          data.mastery,
          skillId,
          level,
          todayKey(),
          passed,
          new Date().toISOString(),
        );
        await putMany("mastery", next);
        await refresh();
      },
    }),
    [data, persisted, ready, refresh, touch],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("Store missing");
  return ctx;
}
