import { exportBackup, importBackup, validateBackup } from "./db";
import type { BackupPayload } from "../types";

export async function downloadBackup(): Promise<BackupPayload> {
  const payload = await exportBackup();
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = payload.exportedAt.slice(0, 10);
  a.href = url;
  a.download = `recallpath-backup-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  return payload;
}

export async function readBackupFile(file: File): Promise<BackupPayload> {
  const text = await file.text();
  let parsed: unknown;
  try {
    parsed = JSON.parse(text) as unknown;
  } catch {
    throw new Error("That file is not valid JSON.");
  }
  return validateBackup(parsed);
}

export async function applyBackup(
  payload: BackupPayload,
  mode: "merge" | "replace",
): Promise<void> {
  await importBackup(payload, mode);
}
