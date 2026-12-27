import type { Passage } from "../types";

export const PASSAGES: Passage[] = [
  {
    id: "p1-yeast",
    level: 1,
    topic: "Science",
    title: "Why bread dough rises",
    preQuestion: "What gas makes dough expand, and where does it come from?",
    text: `Bread dough rises because yeast cells feed on sugars in the flour and release carbon dioxide. The gas forms tiny bubbles that stretch the stretchy gluten network. If the dough is too cold, the yeast work slowly and the loaf stays dense. If it is too hot, the yeast can die and the dough collapses.

Salt does more than season the loaf. It tightens gluten and slows yeast, which gives the baker time to shape the dough. A baker who forgets the salt often ends up with a slack dough that spreads instead of holding a round.

Kneading lines up gluten strands so the dough can trap gas. A short rest after mixing lets the flour absorb water, which makes kneading easier. The rise is finished when a finger poke springs back slowly and leaves a small dent. That simple test tells the baker the gluten is holding gas without tearing.`,
    keyIdeas: [
      "Yeast turns sugars into carbon dioxide that inflates the dough.",
      "Gluten forms a stretchy net that traps the gas bubbles.",
      "Temperature changes how fast yeast work and can kill them if too hot.",
      "Salt seasons, tightens gluten, and slows fermentation.",
      "A slow spring-back after a poke means the rise is ready.",
    ],
    questions: [
      {
        q: "What do yeast cells release that makes dough rise?",
        options: ["Oxygen", "Carbon dioxide", "Steam only", "Nitrogen"],
        answer: 1,
        kind: "detail",
      },
      {
        q: "What is the main idea of the passage?",
        options: [
          "Salt is the only ingredient that matters in bread.",
          "Dough rises when yeast gas is trapped by gluten under the right conditions.",
          "Hot kitchens always make better bread.",
          "Kneading is unnecessary if flour is expensive.",
        ],
        answer: 1,
        kind: "main",
      },
      {
        q: "If a baker leaves salt out, what is most likely?",
        options: [
          "The dough becomes slack and spreads.",
          "The yeast immediately die.",
          "The loaf becomes sweeter.",
          "Gluten disappears completely.",
        ],
        answer: 0,
        kind: "inference",
      },
    ],
  },
  {
    id: "p1-library",
    level: 1,
    topic: "History",
    title: "A town library after the fire",
    preQuestion: "How did the town keep reading going after the library burned?",
    text: `In the winter of 1911, a stove fire gutted the only public library in the river town of Hartwell. The brick walls stood, but the card catalog, the oak tables, and most of the books were gone. For two weeks the librarian, Ada Morse, worked from a church basement with a donated crate of novels and a handwritten list of borrowers.

Townspeople brought books from attics. A printer offered leftover paper so Morse could copy titles onto new cards. Children carried notes between houses when someone asked for a volume that had survived in a private home. By spring the town had voted a small tax to rebuild the reading room.

The rebuilt library kept one burned beam above the door. Morse said the beam was a reminder that a library is not only a building. It is a habit of sharing what people know. The first new shelf held practical books on farming, because the floodplain harvest had failed that same year.`,
    keyIdeas: [
      "A stove fire destroyed most of Hartwell’s library in 1911.",
      "Ada Morse kept lending from a church basement with donated books.",
      "Residents shared private books and the printer supplied card paper.",
      "A town tax paid to rebuild the reading room.",
      "The library shifted toward practical farming books after a failed harvest.",
    ],
    questions: [
      {
        q: "Where did lending continue right after the fire?",
        options: ["A train station", "A church basement", "The mayor’s barn", "A riverboat"],
        answer: 1,
        kind: "detail",
      },
      {
        q: "What is the passage mainly about?",
        options: [
          "How a town rebuilt a shared reading habit after a fire.",
          "Why stoves should be banned.",
          "The invention of the card catalog.",
          "A flood that destroyed every farm.",
        ],
        answer: 0,
        kind: "main",
      },
      {
        q: "Why did the first new shelf hold farming books?",
        options: [
          "Morse disliked novels.",
          "The harvest had failed and people needed practical help.",
          "The tax law required agricultural titles.",
          "Children refused to read stories.",
        ],
        answer: 1,
        kind: "inference",
      },
    ],
  },
  {
    id: "p1-inbox",
    level: 1,
    topic: "Everyday reasoning",
    title: "The two-minute inbox rule",
    preQuestion: "When should a message be handled immediately, and when should it wait?",
    text: `A crowded inbox feels urgent even when most messages can wait. One practical rule is to sort first and act second. If a message takes less than two minutes and someone is blocked without your reply, handle it now. If it needs thought, put it on a short list and close the inbox.

The rule fails when every message is treated as a two-minute task. A “quick” reply that opens a long thread is not quick. Another failure is checking mail between every paragraph of real work. Each check costs a restart, even if the message itself is small.

A better habit is to open the inbox at set times, apply the two-minute rule, and then leave. The goal is not an empty inbox. The goal is to protect the stretch of attention needed for reading, writing, or planning.`,
    keyIdeas: [
      "Sort messages before acting on them.",
      "Handle a true two-minute unblock immediately.",
      "Longer items go on a short list, then the inbox closes.",
      "Repeated checking breaks attention even when messages are small.",
      "The aim is protected attention, not an empty inbox.",
    ],
    questions: [
      {
        q: "What should happen to a task that needs real thought?",
        options: [
          "Answer it in one rushed line.",
          "Put it on a short list and close the inbox.",
          "Delete it.",
          "Forward it to everyone.",
        ],
        answer: 1,
        kind: "detail",
      },
      {
        q: "What is the main point?",
        options: [
          "Inboxes should be checked constantly.",
          "A simple sorting rule can protect attention if it is not abused.",
          "Two-minute tasks never exist.",
          "Email is always more important than reading.",
        ],
        answer: 1,
        kind: "main",
      },
      {
        q: "Why can a “quick” reply still be costly?",
        options: [
          "It may open a long thread and break focus.",
          "It always deletes the original message.",
          "It uses too much electricity.",
          "It prevents the inbox from loading.",
        ],
        answer: 0,
        kind: "inference",
      },
    ],
  },
  {
    id: "p1-sleep-notes",
    level: 1,
    topic: "Psychology",
    title: "Why a review after sleep helps",
    preQuestion: "Why might tomorrow’s short review beat another reread tonight?",
    text: `After a day of reading, the brain does not simply store a photocopy of the page. During sleep, recently learned material is reactivated and gradually linked with older knowledge. That is one reason a short review the next day often does more than a third reread the same evening.

Sleep loss hits attention first. A tired reader can finish a chapter and still miss the thread of the argument. The pages were seen, but the ideas were not held long enough to connect. Caffeine can hide some of that fog for a while; it does not replace the night of sleep that was skipped.

A practical plan is modest: stop heavy reading when you are already fading, write a few recall lines, and review those lines after sleep. The review is retrieval, not another pass with a highlighter.`,
    keyIdeas: [
      "Sleep helps reactivate and link recently learned material.",
      "A next-day review can beat another same-night reread.",
      "Sleep loss impairs attention, so the thread of a chapter is easier to lose.",
      "Caffeine does not replace missed sleep.",
      "Write recall lines, then retrieve them after sleep.",
    ],
    questions: [
      {
        q: "What does the passage say sleep does with recent learning?",
        options: [
          "Deletes it to make room.",
          "Reactivates it and links it with older knowledge.",
          "Turns it into muscle memory only.",
          "Stores a perfect photocopy of each page.",
        ],
        answer: 1,
        kind: "detail",
      },
      {
        q: "What is the main idea?",
        options: [
          "Sleep and a later retrieval review support remembering what you read.",
          "Highlighters are the best study tool.",
          "Caffeine replaces sleep.",
          "Reading at night is always harmful.",
        ],
        answer: 0,
        kind: "main",
      },
      {
        q: "Why might a tired reader finish a chapter and still miss the argument?",
        options: [
          "Sleep loss weakens attention needed to hold the thread.",
          "Chapters become shorter when tired.",
          "The eyes stop working entirely.",
          "Paper absorbs less ink at night.",
        ],
        answer: 0,
        kind: "inference",
      },
    ],
  },
  {
    id: "p2-tides",
    level: 2,
    topic: "Science",
    title: "Why tides have two high waters",
    preQuestion: "If the Moon pulls water toward itself, why is there also a high tide on the far side of Earth?",
    text: `A common picture of tides says the Moon pulls a bulge of ocean toward itself. That picture is incomplete. The Moon’s gravity is stronger on the near side of Earth than at the center, and weaker on the far side. The difference stretches the oceans into two bulges: one facing the Moon and one on the opposite side.

Earth rotates through those bulges, so many coasts see two high tides in a little more than a day. The Sun also raises tides, though its tidal effect is weaker than the Moon’s because the Sun is much farther away. When Sun and Moon line up, the bulges add and spring tides are larger. When they pull at right angles, neap tides are smaller.

Local geography still matters. A bay can funnel water and exaggerate the rise, while a nearly enclosed sea may show only a modest tide. The two-bulge model explains the daily pattern; the shoreline explains why one harbor floods a dock while a nearby beach barely notices.`,
    keyIdeas: [
      "Tides come from differences in the Moon’s pull across Earth, not a single tug.",
      "Two ocean bulges form: one toward the Moon and one on the far side.",
      "Earth’s rotation through the bulges produces the cycle of high and low water.",
      "The Sun also raises tides; alignment creates spring tides and right angles create neap tides.",
      "Bays and enclosed seas change how large the local tide appears.",
    ],
    questions: [
      {
        q: "Why does a far-side bulge form?",
        options: [
          "The Moon’s pull is weaker on the far side than at Earth’s center.",
          "Wind always blows away from the Moon.",
          "The Sun cancels gravity on the near side.",
          "Earth’s core is made of water.",
        ],
        answer: 0,
        kind: "detail",
      },
      {
        q: "What is the passage mainly explaining?",
        options: [
          "Why tides follow a two-bulge pattern and why local coasts still differ.",
          "How to predict every storm.",
          "Why the Moon has no ocean.",
          "How harbors are built.",
        ],
        answer: 0,
        kind: "main",
      },
      {
        q: "When are tides typically largest?",
        options: [
          "When Sun and Moon line up.",
          "When the Moon is new and invisible only.",
          "When bays are closed.",
          "When Earth stops rotating.",
        ],
        answer: 0,
        kind: "inference",
      },
      {
        q: "What does the incomplete picture of tides leave out?",
        options: [
          "The far-side bulge caused by differential gravity.",
          "The existence of the Moon.",
          "The fact that oceans are wet.",
          "The role of fish.",
        ],
        answer: 0,
        kind: "inference",
      },
    ],
  },
  {
    id: "p2-print",
    level: 2,
    topic: "History",
    title: "What changed when books got cheaper",
    preQuestion: "Besides making more copies, how did cheaper printing change who could argue in public?",
    text: `Before printing with movable type spread through Europe, a book was a slow object. Copyists wrote by hand, errors crept in, and a single volume could cost as much as a craftsman’s wages for months. Monasteries and wealthy houses kept libraries; most people met texts by hearing them read aloud.

Cheaper copies did not instantly create a reading public. Paper still had to be made, type had to be set, and literacy was uneven. What printing did change was the speed of correction and the reach of an argument. A pamphlet could answer another pamphlet within weeks. Scholars could compare editions instead of trusting a single manuscript. Reformers, merchants, and governments all learned that a claim in print could travel farther than a claim spoken in one square.

The deeper shift was social. Once a text could be owned by many households, reading became a private practice as well as a public event. That privacy made it easier to reread, mark, and disagree. Print did not guarantee better ideas. It made disagreement cheaper to circulate, which forced institutions to answer in the same medium.`,
    keyIdeas: [
      "Hand-copied books were slow, costly, and often heard rather than owned.",
      "Print did not instantly create universal literacy or cheap paper.",
      "Faster copying let arguments and corrections circulate quickly.",
      "Comparing editions reduced dependence on a single manuscript.",
      "Private ownership of texts made rereading and disagreement easier.",
    ],
    questions: [
      {
        q: "How did most people encounter texts before cheap print?",
        options: [
          "By hearing them read aloud.",
          "By downloading them.",
          "By carving them on coins.",
          "By watching films.",
        ],
        answer: 0,
        kind: "detail",
      },
      {
        q: "What is the main argument?",
        options: [
          "Print made disagreement cheaper to circulate and changed how texts were used.",
          "Copyists never made errors.",
          "Governments refused to use print.",
          "Literacy was already universal.",
        ],
        answer: 0,
        kind: "main",
      },
      {
        q: "Why did comparing editions matter to scholars?",
        options: [
          "They no longer had to trust a single manuscript.",
          "Editions were always identical.",
          "Manuscripts were illegal.",
          "Print removed the need to read.",
        ],
        answer: 0,
        kind: "inference",
      },
      {
        q: "What does the author refuse to claim?",
        options: [
          "That print guaranteed better ideas.",
          "That pamphlets could answer each other.",
          "That books had been expensive.",
          "That reading could become private.",
        ],
        answer: 0,
        kind: "inference",
      },
    ],
  },
  {
    id: "p2-cache",
    level: 2,
    topic: "Technology",
    title: "Why a cache can make a slow disk feel fast",
    preQuestion: "What bet does a cache make about the next request a program will make?",
    text: `A processor can add numbers far faster than a disk can fetch them. If every request waited for the slowest device, most programs would spend their lives idle. A cache is a small, faster store that keeps copies of data the system expects to need again soon.

The bet is locality. Programs often reuse the same instructions in a loop, and they often read neighboring records after reading one record. When the bet is right, the cache answers and the disk stays quiet. When the bet is wrong, the system pays a miss: it fetches from the slower layer and may evict something else to make room.

Caches therefore need a replacement rule. Least-recently-used is a common rule because old, untouched items are often less likely to return immediately. No rule is perfect. A scan of a huge file can flush useful data and leave the cache full of items that will not be reused. Engineers measure hit rate, but they also watch whether the cache is helping the actual workload rather than a tidy benchmark.`,
    keyIdeas: [
      "Processors outrun disks, so waiting on every fetch wastes time.",
      "A cache keeps fast copies of data expected to be reused.",
      "The design bets on locality: loops and nearby records.",
      "A miss fetches from slower storage and may evict another item.",
      "Replacement rules such as least-recently-used can fail on large scans.",
    ],
    questions: [
      {
        q: "What does a cache store?",
        options: [
          "Fast copies of data expected to be needed again.",
          "Only deleted files.",
          "The entire internet.",
          "Power for the disk.",
        ],
        answer: 0,
        kind: "detail",
      },
      {
        q: "What is the main idea?",
        options: [
          "Caches speed work by betting on reuse, and that bet can fail.",
          "Disks are always faster than processors.",
          "Replacement rules are unnecessary.",
          "Benchmarks never mislead engineers.",
        ],
        answer: 0,
        kind: "main",
      },
      {
        q: "Why can scanning a huge file hurt later performance?",
        options: [
          "It can evict useful items and fill the cache with one-time data.",
          "It makes the processor slower forever.",
          "It deletes the operating system.",
          "It turns the cache into a disk.",
        ],
        answer: 0,
        kind: "inference",
      },
      {
        q: "What does locality mean in this passage?",
        options: [
          "Programs often reuse recent instructions and nearby data.",
          "Computers must stay in one city.",
          "Caches only work offline.",
          "Disks store data alphabetically.",
        ],
        answer: 0,
        kind: "inference",
      },
    ],
  },
  {
    id: "p2-confidence",
    level: 2,
    topic: "Psychology",
    title: "Confidence is not the same as recall",
    preQuestion: "Why can a student feel sure after rereading and still remember less a week later?",
    text: `Familiarity arrives quickly. After a second reading, sentences look known, and that feeling is easy to treat as evidence that the material is stored. Retrieval tells a harsher story. When the page is gone, the reader has to rebuild the idea from memory. The rebuild can fail even when the sentences still feel familiar.

This gap is sometimes called an illusion of competence. Restudying raises confidence because the text is present and fluent. Testing lowers the comfort of the moment and improves later recall, including on questions that require inference rather than matching a phrase. The discomfort is information: it shows which ideas cannot yet be produced.

A practical correction is to rate confidence before checking the text, then compare the rating with what was actually recalled. Over time the ratings become more honest. The goal is not to feel unsure. The goal is to know when a feeling of knowing is only a feeling.`,
    keyIdeas: [
      "Familiarity from rereading can be mistaken for stored knowledge.",
      "Retrieval requires rebuilding an idea without the page.",
      "Restudying can raise confidence while later recall is weaker.",
      "Testing is less comfortable and better for delayed memory.",
      "Rating confidence before checking helps calibrate judgment.",
    ],
    questions: [
      {
        q: "What does retrieval require that rereading does not?",
        options: [
          "Rebuilding the idea without the page.",
          "Highlighting every sentence.",
          "Reading faster.",
          "Skipping examples.",
        ],
        answer: 0,
        kind: "detail",
      },
      {
        q: "What is the main point?",
        options: [
          "A feeling of knowing can diverge from what can actually be recalled.",
          "Confidence is always accurate.",
          "Testing should be avoided because it feels hard.",
          "Rereading is useless in every case.",
        ],
        answer: 0,
        kind: "main",
      },
      {
        q: "Why rate confidence before checking the text?",
        options: [
          "To compare the prediction with actual recall and calibrate judgment.",
          "To increase the score automatically.",
          "To skip retrieval.",
          "To prove the text was highlighted.",
        ],
        answer: 0,
        kind: "inference",
      },
      {
        q: "What does the passage say discomfort during testing provides?",
        options: [
          "Information about which ideas cannot yet be produced.",
          "Proof that the reader cannot learn.",
          "A reason to reread immediately.",
          "A measure of intelligence.",
        ],
        answer: 0,
        kind: "inference",
      },
    ],
  },
  {
    id: "p3-crispr-caution",
    level: 3,
    topic: "Science",
    title: "Why a precise cut is not a finished edit",
    preQuestion: "If a molecular tool can cut DNA at a chosen site, why is the outcome still uncertain?",
    text: `Gene-editing tools can be directed to a chosen DNA sequence, which makes them sound like word processors for the genome. The cut is only the first event. After a break, the cell repairs DNA with its own machinery. One repair path rejoins ends and often leaves a small insertion or deletion. Another path can copy from a supplied template, but that path is less common in many cell types and can still produce unintended changes.

Delivery is a second constraint. A tool that works in a dish must reach the right tissue in a living body, stay active long enough to edit, and then fade so it does not keep cutting. Off-target cuts remain a measurement problem: a guide sequence can resemble other sites, and rare events are hard to detect in a large genome.

Even a clean edit does not settle the biology. Genes sit in networks. Changing one node can shift regulation elsewhere, and the same edit can behave differently across tissues. For that reason, careful work treats editing as a chain of claims — targeting, repair, delivery, and downstream effect — each of which needs its own evidence. Precision at the cut is not the same as control of the outcome.`,
    keyIdeas: [
      "A targeted cut is only the start; the cell’s repair machinery shapes the result.",
      "End-joining often leaves insertions or deletions; template repair is less reliable in many cells.",
      "Delivery must reach the right tissue and then stop.",
      "Off-target cuts are hard to detect because rare events hide in a large genome.",
      "Gene networks mean a clean edit can still have unexpected downstream effects.",
    ],
    questions: [
      {
        q: "What often happens when a cell rejoins cut DNA ends?",
        options: [
          "A small insertion or deletion is left.",
          "The chromosome disappears.",
          "The cell always copies a perfect template.",
          "No repair occurs.",
        ],
        answer: 0,
        kind: "detail",
      },
      {
        q: "What is the main claim?",
        options: [
          "A precise cut does not by itself guarantee a controlled biological outcome.",
          "Gene editing never works.",
          "Delivery is irrelevant.",
          "Genomes contain only one gene.",
        ],
        answer: 0,
        kind: "main",
      },
      {
        q: "Why are rare off-target cuts hard to evaluate?",
        options: [
          "They can hide among the many sites in a large genome.",
          "They always glow under a lamp.",
          "They occur only in plants.",
          "They reverse themselves instantly.",
        ],
        answer: 0,
        kind: "inference",
      },
      {
        q: "Why does the author list targeting, repair, delivery, and downstream effect separately?",
        options: [
          "Each claim needs its own evidence.",
          "Only targeting matters.",
          "The steps are identical.",
          "Biology does not use networks.",
        ],
        answer: 0,
        kind: "inference",
      },
    ],
  },
  {
    id: "p3-standard-time",
    level: 3,
    topic: "History",
    title: "When noon stopped being local",
    preQuestion: "Why did railroads push towns to abandon local solar noon?",
    text: `For most of history, noon was a local event. A town set its clocks by the sun’s highest point, so noon in one valley arrived a few minutes earlier or later than noon in the next. That slack was tolerable when travel was slow. It became costly when railroads ran on published timetables and a missed connection could strand passengers or collide trains.

Railway companies first imposed their own “railway time” along a line. Stations displayed clocks that ignored the town’s solar noon. The public resisted in places, treating the change as an insult to local custom. Commerce gradually sided with the timetable. In 1883, major North American railroads adopted standard time zones, and many cities followed because banks, newspapers, and factories needed one shared hour.

The reform did not make time natural. It made time administrative. A zone is a negotiated strip of longitude, not a fact about the sky. Daylight saving later showed the same point: clocks can be moved for coordination even when sunrise does not move. The deeper lesson is that shared schedules create shared institutions. Once strangers must meet on time, local noon becomes a luxury.`,
    keyIdeas: [
      "Local solar noon differed from town to town by minutes.",
      "Railroad timetables made those differences costly and dangerous.",
      "Companies imposed railway time before governments standardized zones.",
      "Cities adopted zones because commerce needed a shared hour.",
      "Standard time is an administrative agreement, not a fact of the sky.",
    ],
    questions: [
      {
        q: "What made local solar noon impractical?",
        options: [
          "Railroad timetables and connections.",
          "The invention of the wristwatch alone.",
          "A ban on sundials.",
          "The disappearance of the sun.",
        ],
        answer: 0,
        kind: "detail",
      },
      {
        q: "What is the main idea?",
        options: [
          "Shared schedules turned time from a local sky event into an administrative system.",
          "Towns never resisted railway time.",
          "Time zones follow mountain ranges.",
          "Daylight saving restored solar noon.",
        ],
        answer: 0,
        kind: "main",
      },
      {
        q: "Why did banks and factories follow railway time?",
        options: [
          "They needed one shared hour to coordinate with others.",
          "They preferred inaccurate clocks.",
          "The sun stopped rising.",
          "Newspapers were banned.",
        ],
        answer: 0,
        kind: "inference",
      },
      {
        q: "What does daylight saving illustrate, according to the passage?",
        options: [
          "Clocks can be moved for coordination even when sunrise stays put.",
          "Sunrise is controlled by railroads.",
          "Local noon is more accurate than any clock.",
          "Zones are facts of astronomy.",
        ],
        answer: 0,
        kind: "inference",
      },
    ],
  },
  {
    id: "p3-backpressure",
    level: 3,
    topic: "Technology",
    title: "Backpressure in a busy pipeline",
    preQuestion: "What should a fast producer do when a slower consumer cannot keep up?",
    text: `In a data pipeline, one stage often produces work faster than the next stage can finish it. If the producer ignores that mismatch, queues grow without bound. Memory fills, latency climbs, and the system fails in a burst rather than slowing down gracefully. Backpressure is the signal that travels upstream and tells the producer to wait.

The signal can be explicit, as when a consumer refuses new items until it has capacity, or implicit, as when a bounded buffer fills and the producer’s write blocks. Dropping items is another policy, useful for live telemetry where an old reading is less valuable than a fresh one. The right policy depends on whether every item must be processed.

Backpressure is easy to disable by accident. An unbounded queue looks like kindness: nothing is refused. In practice it hides overload until the process crashes. Timeouts and retries can make the problem worse if every delayed consumer immediately asks for more work. A stable pipeline makes the bottleneck visible, limits in-flight work, and lets delay propagate to the source instead of accumulating in the middle.`,
    keyIdeas: [
      "A fast producer and slow consumer create growing queues if unchecked.",
      "Backpressure tells the producer to wait when downstream capacity is gone.",
      "Bounded buffers, refusals, or dropping stale items are different policies.",
      "Unbounded queues hide overload until memory or latency fails.",
      "Retries can worsen overload if delayed consumers immediately request more work.",
    ],
    questions: [
      {
        q: "What is backpressure?",
        options: [
          "A signal that tells an upstream producer to wait.",
          "A way to delete the consumer.",
          "A faster disk.",
          "A type of password.",
        ],
        answer: 0,
        kind: "detail",
      },
      {
        q: "What is the main point?",
        options: [
          "Pipelines stay stable when overload is signaled upstream instead of hidden in unbounded queues.",
          "Producers should always run as fast as possible.",
          "Every telemetry reading must be stored forever.",
          "Retries always fix delay.",
        ],
        answer: 0,
        kind: "main",
      },
      {
        q: "When might dropping an item be reasonable?",
        options: [
          "When a fresh live reading is more valuable than a stale one.",
          "When every bank transfer must be kept.",
          "When memory is infinite.",
          "When the consumer is idle.",
        ],
        answer: 0,
        kind: "inference",
      },
      {
        q: "Why can an unbounded queue be dangerous?",
        options: [
          "It hides overload until the process runs out of resources.",
          "It refuses every item.",
          "It makes producers slower by design.",
          "It encrypts the data.",
        ],
        answer: 0,
        kind: "inference",
      },
    ],
  },
  {
    id: "p3-spacing",
    level: 3,
    topic: "Psychology",
    title: "Why the best gap between reviews grows",
    preQuestion: "If you need to remember something for a month, should the reviews be closer together or farther apart than if you need it tomorrow?",
    text: `Massed practice feels efficient. A learner repeats a fact several times in one sitting and leaves with a sense of fluency. Distributed practice inserts gaps. The gaps make retrieval harder, and that difficulty is part of why later memory is stronger. Reviews find the gaps in reviews of hundreds of experiments: spacing beats massing, and the advantage grows when the final test is delayed.

The surprising detail is that the best gap is not a single magic number. When the retention interval is short, a short gap can be enough. When the material must last for weeks, longer gaps between study sessions produce better delayed recall. In other words, the schedule should be planned backward from how long the memory needs to live.

Spacing also interacts with retrieval. A review that only rereads the answer wastes part of the gap. A review that asks for recall, then gives feedback, uses the gap as a test of whether the memory is still reachable. Algorithms such as FSRS estimate when recall probability has fallen to a chosen target and schedule the next review near that point. The estimate is a model, not a guarantee, but it is built for the same fact the experiments showed: memories last longer when practice is retrieved and spaced.`,
    keyIdeas: [
      "Massed practice feels fluent but often loses to spaced practice on delayed tests.",
      "Spacing helps more as the retention interval grows.",
      "The best gap depends on how long the memory must last.",
      "Reviews work better as recall plus feedback than as rereading.",
      "FSRS schedules reviews when estimated recall probability falls to a target.",
    ],
    questions: [
      {
        q: "What happens to the advantage of spacing when the final test is delayed?",
        options: [
          "The advantage tends to grow.",
          "The advantage disappears.",
          "Massing becomes clearly better.",
          "Gaps stop mattering.",
        ],
        answer: 0,
        kind: "detail",
      },
      {
        q: "What is the main idea?",
        options: [
          "Review gaps should match how long the memory must last, and reviews should require recall.",
          "One long study session is always best.",
          "FSRS guarantees perfect memory.",
          "Rereading is the strongest review method.",
        ],
        answer: 0,
        kind: "main",
      },
      {
        q: "If you need a fact for a month, what does the passage imply?",
        options: [
          "Longer gaps between sessions are likely better than cramming.",
          "You should only study the night before.",
          "You should never review.",
          "Short gaps are always optimal.",
        ],
        answer: 0,
        kind: "inference",
      },
      {
        q: "Why is a recall-plus-feedback review better than rereading during a gap?",
        options: [
          "It tests whether the memory is still reachable.",
          "It avoids seeing the answer forever.",
          "It shortens sleep.",
          "It removes the need for spacing.",
        ],
        answer: 0,
        kind: "inference",
      },
    ],
  },
];

export function passagesForLevel(level: number): Passage[] {
  return PASSAGES.filter((p) => p.level === level);
}

export function passageById(id: string): Passage | undefined {
  return PASSAGES.find((p) => p.id === id);
}
