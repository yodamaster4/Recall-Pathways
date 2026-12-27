import type { DrillId } from "../types";

export interface DrillMeta {
  id: DrillId;
  name: string;
  skill: string;
  framing: string;
  minutes: string;
  criterion: string;
  levels: number;
}

export const DRILLS: DrillMeta[] = [
  {
    id: "chunking",
    name: "Working Memory Chunking Span",
    skill: "Grouping items so more of a string can be held at once",
    framing:
      "Practice chunking, a memory strategy. This drill tracks how well you group items on this task. It does not measure general intelligence.",
    minutes: "3–5 min",
    criterion: "Recall at least 80% of items in order at this span.",
    levels: 5,
  },
  {
    id: "focus",
    name: "Sustained Focus Sprint",
    skill: "Uninterrupted reading for a set block of time",
    framing:
      "Build a habit of uninterrupted reading. The timer logs the block and a short recall. It does not claim to increase brain capacity.",
    minutes: "5–25 min",
    criterion: "Finish the sprint and recall at least 80% of the key ideas you listed.",
    levels: 4,
  },
  {
    id: "palace",
    name: "Memory Palace Trainer",
    skill: "Method of loci for ordered lists, names, and steps",
    framing:
      "Learn a mnemonic technique for lists, names, and steps. Progress is recall of this list in order, not a general memory score.",
    minutes: "4–6 min",
    criterion: "Recall at least 80% of items in the correct locus order.",
    levels: 4,
  },
  {
    id: "names",
    name: "Name & Detail Recall",
    skill: "Associating a name with a distinctive detail",
    framing:
      "Practice remembering names and details. Scores describe this exercise only.",
    minutes: "3–4 min",
    criterion: "Match at least 80% of names to the correct detail after a short delay.",
    levels: 4,
  },
  {
    id: "stroop",
    name: "Cognitive Control Switch",
    skill: "Inhibiting an automatic reading response",
    framing:
      "Practice cognitive control on this task. Accuracy and speed describe Stroop-style performance here, not everyday intelligence.",
    minutes: "2–3 min",
    criterion: "Reach at least 80% accuracy on mixed congruent and incongruent trials.",
    levels: 4,
  },
  {
    id: "mixed",
    name: "Mixed Review",
    skill: "Interleaving cards and passage questions from different sources",
    framing:
      "Mixing topics strengthens discrimination between ideas. This is review practice, not a brain-training score.",
    minutes: "3–5 min",
    criterion: "Answer at least 80% of the mixed items correctly.",
    levels: 1,
  },
];

export const NAME_BANK = [
  { name: "Mara Ellison", detail: "keeps a copper kettle and sketches harbor maps" },
  { name: "Jonah Pike", detail: "repairs cellos and walks at dawn" },
  { name: "Priya Raman", detail: "grows cardamom and annotates train timetables" },
  { name: "Ellis Ward", detail: "binds notebooks and collects tide charts" },
  { name: "Sofia Chen", detail: "teaches night-school geometry and bakes rye bread" },
  { name: "Amir Haddad", detail: "catalogs moths and restores fountain pens" },
  { name: "Leah Okonkwo", detail: "rows on the river and translates radio plays" },
  { name: "Theo Martins", detail: "builds weather vanes and reads ship logs" },
  { name: "Hana Berg", detail: "presses wildflowers and tunes upright pianos" },
  { name: "Owen Fraser", detail: "carves spoons and memorizes bus routes" },
];

export const CHUNK_TIPS = [
  "Group digits in threes or fours, the way phone numbers are spoken.",
  "Look for years, repeats, or counting patterns and treat each pattern as one chunk.",
  "Say the groups once under your breath, then write them as groups rather than single items.",
];
