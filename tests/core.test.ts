import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { applyRating, emptyFsrs, previewIntervals, Rating } from "../src/lib/fsrs";
import { recordCriterion, isLevelUnlocked, isMastered } from "../src/lib/mastery";
import { delayedPrompts } from "../src/lib/schedule";
import { passagePassed, scoreKeyIdeas } from "../src/lib/scoring";
import {
  exportBackup,
  importBackup,
  put,
  resetDbHandle,
  validateBackup,
} from "../src/lib/db";
import type { Card, Session } from "../src/types";
import { PASSAGES } from "../src/data/passages";

describe("FSRS scheduling", () => {
  it("changes intervals by rating", () => {
    const card: Card = {
      id: "c1",
      type: "qa",
      front: "Q",
      back: "A",
      fsrs: emptyFsrs(new Date("2026-01-01T12:00:00Z")),
      createdAt: "2026-01-01T12:00:00Z",
    };
    const now = new Date("2026-01-01T12:00:00Z");
    const preview = previewIntervals(card, 0.9, now);
    const again = applyRating(card, Rating.Again, 0.9, now);
    const easy = applyRating(card, Rating.Easy, 0.9, now);
    expect(new Date(easy.card.fsrs.due).getTime()).toBeGreaterThan(
      new Date(again.card.fsrs.due).getTime(),
    );
    expect(preview[Rating.Easy].label).not.toEqual(preview[Rating.Again].label);
    expect(easy.card.fsrs.reps).toBeGreaterThan(0);
  });
});

describe("mastery gating", () => {
  it("requires the criterion on two separate days", () => {
    let records = recordCriterion([], "chunking", 1, "2026-12-01", true, "t1");
    expect(isMastered(records, "chunking", 1)).toBe(false);
    expect(isLevelUnlocked(records, "chunking", 2)).toBe(false);
    records = recordCriterion(records, "chunking", 1, "2026-12-01", true, "t2");
    expect(isMastered(records, "chunking", 1)).toBe(false);
    records = recordCriterion(records, "chunking", 1, "2026-12-02", true, "t3");
    expect(isMastered(records, "chunking", 1)).toBe(true);
    expect(isLevelUnlocked(records, "chunking", 2)).toBe(true);
  });
});

describe("delayed recall", () => {
  it("prompts at 1, 7, and 30 days", () => {
    const session: Session = {
      id: "s1",
      sourceId: "src",
      section: "Ch 1",
      headings: [],
      preQuestions: [],
      pastedText: "",
      startedAt: "2026-11-01T00:00:00Z",
      completedAt: "2026-11-01T00:00:00Z",
      durationSec: 60,
      focusInterruptions: 0,
    };
    const prompts = delayedPrompts([session], [], new Date("2026-12-05T00:00:00Z"));
    expect(prompts.map((p) => p.kind).sort()).toEqual(["1d", "30d", "7d"]);
  });
});

describe("passages and scoring", () => {
  it("ships original passages at three levels", () => {
    expect(new Set(PASSAGES.map((p) => p.level))).toEqual(new Set([1, 2, 3]));
    expect(PASSAGES.length).toBeGreaterThanOrEqual(9);
    for (const passage of PASSAGES) {
      expect(passage.keyIdeas.length).toBeGreaterThanOrEqual(3);
      expect(passage.questions.length).toBeGreaterThanOrEqual(3);
      expect(passage.text.split(/\s+/).length).toBeGreaterThan(80);
    }
  });

  it("scores key ideas and mastery criterion", () => {
    expect(
      scoreKeyIdeas([
        { text: "a", mark: "recalled" },
        { text: "b", mark: "partly" },
      ]),
    ).toBe(75);
    expect(passagePassed(80, 80)).toBe(true);
    expect(passagePassed(79, 100)).toBe(false);
  });
});

describe("JSON backup", () => {
  beforeEach(() => {
    resetDbHandle();
  });

  it("round-trips without data loss", async () => {
    await put("sources", {
      id: "src1",
      title: "Deep Work notes",
      author: "Shane",
      type: "book",
      status: "reading",
      coverColor: "#1d6b63",
      createdAt: "2026-12-25T00:00:00Z",
    });
    const exported = await exportBackup();
    expect(exported.schemaVersion).toBe(1);
    expect(exported.stores.sources).toHaveLength(1);
    await importBackup(validateBackup(exported), "replace");
    const again = await exportBackup();
    expect(again.stores.sources[0]?.title).toBe("Deep Work notes");
  });
});
