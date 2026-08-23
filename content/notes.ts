import { Project, projects } from "./projects";

export type SectionId = "intro" | "work" | "life";
export type EntryKind = "project" | "life";

export interface Section {
  id: SectionId;
  name: string;
}

export const sections: Section[] = [
  { id: "intro", name: "Intro" },
  { id: "work", name: "Work" },
  { id: "life", name: "Life" },
];

export interface Entry {
  id: string;
  section: "work" | "life";
  kind: EntryKind;
  title: string;
  /** Short date shown in the list row ("8/12/26"). */
  date: string;
  /** Full date shown centered above the title, macOS Notes style. */
  longDate: string;
  /** ISO date for sort order (newest first). */
  edited: string;
  preview: string;
  pinned?: boolean;
  project?: Project;
  /** Freeform paragraphs for life scraps. */
  body?: string[];
}

/* ------------------------------------------------------------------ */
/* Intro letter (not an Entry — the landing page)                      */
/* ------------------------------------------------------------------ */

export const introLetter: string[] = [
  "hey, i'm mark.",
  "i build things that make people feel something — preferably laughter, or the quiet joy of a tedious task disappearing. right now i'm co-founding mapier, the city's live feed of social and local life.",
  "i grew up in china and lived across the uk, paris, and the us. that mix shaped how i design: eastern and western aesthetics, remixed until they feel natural. i pull from fashion runways, basketball courts, and formula 1 circuits as much as from code.",
  "i'm at uchicago studying cs and design. when i'm not shipping, i'm cooking, hanging with my cat, or making beats.",
  "if any of this resonates, say hi — haoxiang@uchicago.edu.",
];

export const contactLinks: Array<{ url: string; label: string }> = [
  { url: "mailto:haoxiang@uchicago.edu", label: "haoxiang@uchicago.edu" },
  { url: "https://www.linkedin.com/in/mark-xiong-356aa3210/", label: "LinkedIn" },
  { url: "https://github.com/markxiong0122", label: "GitHub" },
];

/* ------------------------------------------------------------------ */
/* Work timeline                                                       */
/* ------------------------------------------------------------------ */

const projectDates: Record<string, { date: string; longDate: string; edited: string }> = {
  "mapier-ai": { date: "8/19/26", longDate: "August 19, 2026 at 4:12 PM", edited: "2026-08-19" },
  reste: { date: "8/12/26", longDate: "August 12, 2026 at 11:48 PM", edited: "2026-08-12" },
  snowmap: { date: "5/18/26", longDate: "May 18, 2026 at 9:02 AM", edited: "2026-05-18" },
  drinkuplakemichigan: { date: "4/2/26", longDate: "April 2, 2026 at 7:26 PM", edited: "2026-04-02" },
  "legoat-detector": { date: "2/11/26", longDate: "February 11, 2026 at 10:31 PM", edited: "2026-02-11" },
};

const projectEntries: Entry[] = projects.map((project) => ({
  id: `project-${project.id}`,
  section: "work",
  kind: "project",
  title: project.title,
  date: projectDates[project.id]?.date ?? "",
  longDate: projectDates[project.id]?.longDate ?? "",
  edited: projectDates[project.id]?.edited ?? "2026-01-01",
  preview: project.summary,
  pinned: project.id === "mapier-ai",
  project,
}));

const schoolEntries: Entry[] = [
  {
    id: "uchicago",
    section: "work",
    kind: "life",
    title: "UChicago",
    date: "9/1/24",
    longDate: "September 1, 2024",
    edited: "2024-09-01",
    preview: "CS + design. the place that taught me to argue about ideas and then build them.",
    body: [
      "studying computer science and design at the university of chicago.",
      "the coursework is rigorous, but the real education is in the arguments — about what to build, why it matters, and who it serves.",
    ],
  },
];

export const workEntries: Entry[] = [...projectEntries, ...schoolEntries].sort((a, b) =>
  b.edited.localeCompare(a.edited),
);

/* ------------------------------------------------------------------ */
/* Life scraps                                                         */
/* ------------------------------------------------------------------ */

export const lifeEntries: Entry[] = [
  {
    id: "cooking",
    section: "life",
    kind: "life",
    title: "Cooking",
    date: "8/10/26",
    longDate: "August 10, 2026",
    edited: "2026-08-10",
    preview: "sichuan peppercorns, french technique, and the occasional smoke alarm.",
    body: [
      "cooking is how i think with my hands. i grew up on sichuan flavors and learned french technique later — the fusion is where things get interesting.",
      "current obsession: getting the perfect ma-la balance in a weeknight mapo tofu without a wok burner.",
    ],
  },
  {
    id: "cat",
    section: "life",
    kind: "life",
    title: "Cat",
    date: "7/22/26",
    longDate: "July 22, 2026",
    edited: "2026-07-22",
    preview: "my cat, who supervises all code reviews and most meals.",
    body: [
      "i have a cat. she supervises all code reviews and most meals.",
      "her primary contribution to my work is sitting on the keyboard at the exact moment i figure something out.",
    ],
  },
  {
    id: "nyc",
    section: "life",
    kind: "life",
    title: "NYC",
    date: "6/15/26",
    longDate: "June 15, 2026",
    edited: "2026-06-15",
    preview: "exploring new york — the food, the pace, the people.",
    body: [
      "spending time in new york. the city moves at a speed that matches how my brain works.",
      "best meal so far: a hand-pulled noodle spot in flushing that i will not name because it's already too crowded.",
    ],
  },
];

export const allEntries: Entry[] = [...workEntries, ...lifeEntries];

export const pinnedEntries: Entry[] = allEntries.filter((entry) => entry.pinned);

export function sectionName(sectionId: SectionId): string {
  return sections.find((section) => section.id === sectionId)?.name ?? "Notes";
}

export function entriesForSection(sectionId: SectionId): Entry[] {
  if (sectionId === "work") return workEntries;
  if (sectionId === "life") return lifeEntries;
  return [];
}
