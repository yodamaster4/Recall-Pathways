import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type {
  ActivityDay,
  BackupPayload,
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
  StoreName,
} from "../types";
import { STORE_NAMES } from "../types";

interface RecallDB extends DBSchema {
  sources: { key: string; value: Source };
  sessions: { key: string; value: Session };
  recalls: { key: string; value: Recall };
  explanations: { key: string; value: Explanation };
  cards: { key: string; value: Card };
  reviewLogs: { key: string; value: ReviewLog };
  drillResults: { key: string; value: DrillResult };
  readiness: { key: string; value: Readiness };
  moods: { key: string; value: MoodLog };
  reframes: { key: string; value: Reframe };
  journals: { key: string; value: Journal };
  mastery: { key: string; value: Mastery };
  palaces: { key: string; value: Palace };
  passageAttempts: { key: string; value: PassageAttempt };
  activity: { key: string; value: ActivityDay };
  settings: { key: string; value: Settings };
}

const DB_NAME = "recallpath";
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<RecallDB>> | null = null;

export function defaultSettings(): Settings {
  return {
    id: "app",
    theme: "system",
    desiredRetention: 0.9,
    dailyGoalDays: 5,
    routineLength: "standard",
    onboardingDone: false,
    installHintDismissed: false,
  };
}

export function getDb(): Promise<IDBPDatabase<RecallDB>> {
  if (!dbPromise) {
    dbPromise = openDB<RecallDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        db.createObjectStore("sources", { keyPath: "id" });
        db.createObjectStore("sessions", { keyPath: "id" });
        db.createObjectStore("recalls", { keyPath: "id" });
        db.createObjectStore("explanations", { keyPath: "id" });
        db.createObjectStore("cards", { keyPath: "id" });
        db.createObjectStore("reviewLogs", { keyPath: "id" });
        db.createObjectStore("drillResults", { keyPath: "id" });
        db.createObjectStore("readiness", { keyPath: "date" });
        db.createObjectStore("moods", { keyPath: "id" });
        db.createObjectStore("reframes", { keyPath: "id" });
        db.createObjectStore("journals", { keyPath: "id" });
        db.createObjectStore("mastery", { keyPath: ["skillId", "level"] });
        db.createObjectStore("palaces", { keyPath: "id" });
        db.createObjectStore("passageAttempts", { keyPath: "id" });
        db.createObjectStore("activity", { keyPath: "date" });
        db.createObjectStore("settings", { keyPath: "id" });
      },
    });
  }
  return dbPromise;
}

export async function getAll<T>(store: StoreName): Promise<T[]> {
  const db = await getDb();
  return (await db.getAll(store)) as T[];
}

export async function put<T>(store: StoreName, value: T): Promise<void> {
  const db = await getDb();
  await db.put(store, value as never);
}

export async function putMany<T>(store: StoreName, values: T[]): Promise<void> {
  const db = await getDb();
  const tx = db.transaction(store, "readwrite");
  for (const value of values) {
    await tx.store.put(value as never);
  }
  await tx.done;
}

export async function remove(store: StoreName, key: string): Promise<void> {
  const db = await getDb();
  await db.delete(store, key);
}

export async function clearStore(store: StoreName): Promise<void> {
  const db = await getDb();
  await db.clear(store);
}

export async function loadSettings(): Promise<Settings> {
  const db = await getDb();
  const existing = await db.get("settings", "app");
  if (existing) return { ...defaultSettings(), ...existing };
  const created = defaultSettings();
  await db.put("settings", created);
  return created;
}

export async function exportBackup(): Promise<BackupPayload> {
  const stores = {} as BackupPayload["stores"];
  for (const name of STORE_NAMES) {
    (stores as Record<string, unknown>)[name] = await getAll(name);
  }
  return {
    schemaVersion: 1,
    app: "RecallPath",
    exportedAt: new Date().toISOString(),
    stores,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function validateBackup(raw: unknown): BackupPayload {
  if (!isRecord(raw)) throw new Error("Backup is not a JSON object.");
  if (raw.schemaVersion !== 1) throw new Error("Unsupported backup schema.");
  if (raw.app !== "RecallPath") throw new Error("This file is not a RecallPath backup.");
  if (!isRecord(raw.stores)) throw new Error("Backup is missing stores.");
  for (const name of STORE_NAMES) {
    const rows = raw.stores[name];
    if (rows !== undefined && !Array.isArray(rows)) {
      throw new Error(`Store ${name} is invalid.`);
    }
  }
  const stores = {} as BackupPayload["stores"];
  for (const name of STORE_NAMES) {
    (stores as Record<string, unknown>)[name] = Array.isArray(raw.stores[name])
      ? raw.stores[name]
      : [];
  }
  return {
    schemaVersion: 1,
    app: "RecallPath",
    exportedAt:
      typeof raw.exportedAt === "string" ? raw.exportedAt : new Date().toISOString(),
    stores,
  };
}

export async function importBackup(
  payload: BackupPayload,
  mode: "merge" | "replace",
): Promise<void> {
  const db = await getDb();
  const tx = db.transaction([...STORE_NAMES], "readwrite");
  if (mode === "replace") {
    for (const name of STORE_NAMES) {
      await tx.objectStore(name).clear();
    }
  }
  for (const name of STORE_NAMES) {
    const rows = payload.stores[name] as unknown[];
    for (const row of rows) {
      await tx.objectStore(name).put(row as never);
    }
  }
  await tx.done;
}

export async function markActivity(kind: string, date: string): Promise<ActivityDay> {
  const db = await getDb();
  const existing = (await db.get("activity", date)) ?? { date, kinds: [] };
  if (!existing.kinds.includes(kind)) existing.kinds.push(kind);
  await db.put("activity", existing);
  return existing;
}

export async function requestPersistence(): Promise<boolean> {
  try {
    if (navigator.storage?.persist) {
      const already = await navigator.storage.persisted?.();
      if (already) return true;
      return await navigator.storage.persist();
    }
  } catch {
    return false;
  }
  return false;
}

export function resetDbHandle(): void {
  dbPromise = null;
}
