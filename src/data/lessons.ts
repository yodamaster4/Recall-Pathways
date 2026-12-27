export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  body: string[];
  practice: string;
}

export const LESSONS: Lesson[] = [
  {
    id: "reread-illusion",
    title: "Why rereading feels like knowing",
    minutes: 2,
    body: [
      "Rereading makes a page feel familiar. Familiarity is easy to mistake for memory.",
      "In a classic prose study, students who restudied felt more confident, but students who practiced free recall remembered substantially more a week later.",
      "RecallPath asks you to write what you remember before you look back. The gap you notice is useful information, not a verdict on you.",
    ],
    practice: "After your next short read, put the text away and write for two minutes before checking.",
  },
  {
    id: "recall-prompt",
    title: "How to write a good recall prompt",
    minutes: 2,
    body: [
      "A useful prompt is specific enough to start retrieval and open enough to show what is missing.",
      "Try: “Write the main claim, the two supporting reasons, and one example.”",
      "Avoid prompts that only ask you to recognize a phrase you just highlighted.",
    ],
    practice: "Turn one heading from your current book into a recall prompt before you read.",
  },
  {
    id: "headings-questions",
    title: "Turning headings into questions",
    minutes: 2,
    body: [
      "A heading is a compressed claim. Expanding it into a question gives reading a target.",
      "Attempting an answer before you read — even a wrong one — can improve later test performance.",
      "Save the guess. Comparing it with the text is part of the learning, not a score of your worth.",
    ],
    practice: "Write two questions from the next section’s headings and guess before you read.",
  },
  {
    id: "self-explain",
    title: "Self-explanation starters",
    minutes: 2,
    body: [
      "Explaining in your own words forces you to connect ideas instead of repeating sentences.",
      "Useful starters: What is the main point? Why is it true? How does it connect to something I already know?",
      "If you cannot explain a step, that is the place to look back — feedback, not another full reread.",
    ],
    practice: "After your next recall, answer the three starters in two or three sentences.",
  },
  {
    id: "palace-lists",
    title: "Memory palace for lists from a chapter",
    minutes: 3,
    body: [
      "The method of loci places vivid images along a familiar route so an ordered list is easier to retrieve.",
      "It is a technique for lists, names, steps, and key points. It is not a general comprehension method.",
      "Evidence for immediate serial recall is strong; overall study quality in reviews is mixed, so treat it as a trained skill.",
    ],
    practice: "Open Sharpen → Memory Palace and place five key points from a chapter along a short route.",
  },
];
