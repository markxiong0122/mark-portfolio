import { Project, projects } from "./projects";

export type SectionId = "intro" | "work" | "life" | "writings";
export type EntryKind = "project" | "life";

export interface Section {
  id: SectionId;
  name: string;
}

export const sections: Section[] = [
  { id: "intro", name: "Intro" },
  { id: "work", name: "Work" },
  { id: "life", name: "Life" },
  { id: "writings", name: "Writings" },
];

export interface Entry {
  id: string;
  section: "work" | "life" | "writings";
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
  /** Photo attachments shown below the body. */
  images?: string[];
}

/* ------------------------------------------------------------------ */
/* Intro letter (not an Entry — the landing page)                      */
/* ------------------------------------------------------------------ */

export const introLetter: string[] = [
  "hiii u've found my site. this is mark",
  "i graduated from university of chicago recently with cs and media art and design degrees, currently exploring and building in the bay.",
  "only a couple of friends live in the bay (east bay, emeryville), and i like going out and exploring (golf, hike, literally anything). havent hit a course 2 mo here since i couldn't find a buddy, so i built [mapi.social](entry:project-mapi-social), it lives in your contacts and finds people connected to you that you might not know yet when u have a plan, reaches out to them, and makes sure u have a good time.",
  "besides founder/builder/unemployed role, i hang with [rocky](entry:rocky) (adopted him when i was in chicago), [cook](entry:cooking) a lot (specialized in meal prep and elaborate multi-course Chinese feasts, u can pay me to meal prep for u if u want lol), and do random side quests (mediocre golf swing, decent on the court, etc).",
  "find me",
];

export const contactLinks: Array<{ url: string; label: string }> = [
  { url: "https://www.linkedin.com/in/mark-xiong-356aa3210/", label: "LinkedIn" },
  { url: "https://www.instagram.com/_markxiong", label: "Instagram" },
  { url: "https://x.com/beaniedude0122", label: "X" },
  { url: "mailto:mark@mapier.ai", label: "mark@mapier.ai" },
];

/* ------------------------------------------------------------------ */
/* Work timeline                                                       */
/* ------------------------------------------------------------------ */

const projectDates: Record<string, { date: string; longDate: string; edited: string }> = {
  "mapi-social": { date: "8/19/26", longDate: "August 19, 2026 at 4:12 PM", edited: "2026-08-19" },
  snowmap: { date: "Mar 2025", longDate: "March 2025", edited: "2025-03-01" },
  coalition: { date: "8/29/25", longDate: "August 29, 2025", edited: "2025-08-29" },
  "chrome-status": { date: "8/30/24", longDate: "August 30, 2024", edited: "2024-08-30" },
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
  pinned: project.id === "mapi-social",
  project,
}));

export const workEntries: Entry[] = projectEntries.sort((a, b) =>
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
    date: "childhood",
    longDate: "since childhood",
    edited: "2005-01-01",
    preview: "mom's recipes, dialed macros, and multi-course feasts.",
    body: [
      "i was never really the typical kid growing up. when i wasn't buried in video games, books, or movies, you'd find me lingering in the kitchen watching my mom cook and picking up her recipes",
      "i was definitely on the heavier side as a kid. once i got older and fell in love with fitness, i started paying way closer attention to what i was putting into my body. that turned into an obsession with balancing real flavor and clean nutrition: squeezing every bit of taste out of a dish while locking in dialed macros (dropped 20 lbs in 3 months doing this)",
      "nowadays it ranges from massive multi-course feasts for friends to dialed-in weekly meal preps. but seriously, if you're in the bay and tired of burning cash on doordash just to eat mid food, hit me up. i'll happily meal prep for you",
    ],
    images: [
      "/images/cooking/feast.jpg",
      "/images/cooking/mealprep.jpg",
      "/images/cooking/hotpot-beer.jpg",
      "/images/cooking/hotpot-spread.jpg",
      "/images/cooking/hotpot-lamb.jpg",
      "/images/cooking/mapo-tofu.jpg",
    ],
  },
  {
    id: "rocky",
    section: "life",
    kind: "life",
    title: "Rocky",
    date: "6/14/25",
    longDate: "June 14, 2025",
    edited: "2025-06-14",
    preview: "adopted from paws chicago. professional cuddler, shoelace connoisseur.",
    body: [
      "i adopted rocky back on june 14, 2025 from paws chicago. the day before i officially took him home, i visited the shelter and he instantly started jumping all over the place and chewing on my shoelaces for fun. i knew right then i couldn't leave without him",
      "he's a huge cuddler and only gets clingier as he grows up. if i ever need to catch up on sleep and make him stay in his own bed instead of mine, he sometimes wakes up with teary eyes in the morning",
    ],
    images: [
      "/images/rocky/rocky-8.jpg",
      "/images/rocky/rocky-7.jpg",
      "/images/rocky/rocky-6.jpg",
      "/images/rocky/rocky-5.jpg",
      "/images/rocky/rocky-4.jpg",
      "/images/rocky/rocky-3.jpg",
      "/images/rocky/rocky-1.jpg",
      "/images/rocky/rocky-2.jpg",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Writings                                                            */
/* ------------------------------------------------------------------ */

export const writingEntries: Entry[] = [
  {
    id: "writing-again",
    section: "writings",
    kind: "life",
    title: "writing again",
    date: "8/22/26",
    longDate: "August 22, 2026",
    edited: "2026-08-22",
    preview: "with adhd i can never really just sit down and write stuff lol",
    body: [
      "with adhd i can never really just sit down and write stuff lol",
      "but in the past i used to dump raw thoughts once in a while and send them to a small circle of friends i vibe with and trust. looking back at them now i feel pretty cringe ngl, but surprisingly some of those actually resonated with people and inspired them a bit",
      "so i'm trying to get my writing habit back here (hopefully). still gonna be super raw thoughts, and hopefully i won't cringe as hard looking back this time",
    ],
  },
];

export const allEntries: Entry[] = [...workEntries, ...lifeEntries, ...writingEntries];

export const pinnedEntries: Entry[] = allEntries.filter((entry) => entry.pinned);

export function sectionName(sectionId: SectionId): string {
  return sections.find((section) => section.id === sectionId)?.name ?? "Notes";
}

export function entriesForSection(sectionId: SectionId): Entry[] {
  if (sectionId === "work") return workEntries;
  if (sectionId === "life") return lifeEntries;
  if (sectionId === "writings") return writingEntries;
  return [];
}
