import { Project, projects } from "./projects";
import { Track, tracks } from "./tracks";

export type FolderId = "profile" | "projects" | "music" | "art";
export type NoteKind = "profile" | "contact" | "project" | "track" | "art";

export interface Folder {
  id: FolderId;
  name: string;
}

export const folders: Folder[] = [
  { id: "profile", name: "Profile" },
  { id: "projects", name: "Projects" },
  { id: "music", name: "Music" },
  { id: "art", name: "Art" },
];

export interface Note {
  id: string;
  kind: NoteKind;
  folderId: FolderId;
  title: string;
  /** Short date shown in the list row ("Yesterday", "8/12/26"). */
  date: string;
  /** Full date shown centered above the note title, macOS Notes style. */
  longDate: string;
  /** ISO date for sort order (newest first). */
  edited: string;
  preview: string;
  pinned?: boolean;
  tags: string[];
  project?: Project;
  track?: Track;
}

export const bioParagraphs: string[] = [
  "Mark is an entrepreneur and builder who creates user-facing products that make people actually feel something\u2014preferably laughter, or joy brought by the disappearance of tedious work. He\u2019s drawn to projects that sit at the intersection of technical challenge and emotional payoff, where clever engineering meets genuine human delight or genuine productivity gains.",
  "Growing up in China and living across the UK, Paris, and the US shaped his approach to design: he specializes in multicultural fusion, blending Eastern and Western aesthetics in ways that feel natural rather than forced. Whether it\u2019s sampling guzheng over trap beats or building social apps, he\u2019s interested in how cultural elements can remix into something entirely new.",
  "Mark\u2019s creative sense pulls equally from fashion runways, basketball courts, and Formula 1 circuits\u2014he believes good design borrows shamelessly from everywhere. His work spans beat production, computer vision experiments, and mobile apps, united by a philosophy that technology should either simplify your life or make you smile. Ideally both.",
];

export const contactLinks: Array<{ url: string; label: string }> = [
  { url: "mailto:haoxiang@uchicago.edu", label: "haoxiang@uchicago.edu" },
  { url: "https://www.linkedin.com/in/mark-xiong-356aa3210/", label: "LinkedIn" },
  { url: "https://github.com/markxiong0122", label: "GitHub" },
];

const projectDates: Record<string, { date: string; longDate: string; edited: string }> = {
  "mapier-ai": { date: "8/19/26", longDate: "August 19, 2026 at 4:12 PM", edited: "2026-08-19" },
  reste: { date: "8/12/26", longDate: "August 12, 2026 at 11:48 PM", edited: "2026-08-12" },
  snowmap: { date: "5/18/26", longDate: "May 18, 2026 at 9:02 AM", edited: "2026-05-18" },
  drinkuplakemichigan: { date: "4/2/26", longDate: "April 2, 2026 at 7:26 PM", edited: "2026-04-02" },
  "legoat-detector": { date: "2/11/26", longDate: "February 11, 2026 at 10:31 PM", edited: "2026-02-11" },
};

const projectTags: Record<string, string[]> = {
  "mapier-ai": ["startup", "product"],
  reste: ["mobile", "ai", "hackathon"],
  snowmap: ["web", "startup"],
  drinkuplakemichigan: ["hardware", "design"],
  "legoat-detector": ["computer-vision", "fun"],
};

const trackDates: Record<string, { date: string; longDate: string; edited: string }> = {
  "155": { date: "6/24/26", longDate: "June 24, 2026 at 1:57 AM", edited: "2026-06-24" },
  "all-around": { date: "7/9/26", longDate: "July 9, 2026 at 12:14 AM", edited: "2026-07-09" },
  "silk-808": { date: "7/21/26", longDate: "July 21, 2026 at 2:40 AM", edited: "2026-07-21" },
};

const staticNotes: Note[] = [
  {
    id: "about-me",
    kind: "profile",
    folderId: "profile",
    title: "About Me",
    date: "Today",
    longDate: "August 21, 2026 at 9:41 AM",
    edited: "2026-08-21",
    preview:
      "Entrepreneur & builder. Products that make people feel something\u2014multicultural fusion, from guzheng samples to social apps.",
    pinned: true,
    tags: ["about"],
  },
  {
    id: "contact",
    kind: "contact",
    folderId: "profile",
    title: "Contact",
    date: "Yesterday",
    longDate: "August 20, 2026 at 6:03 PM",
    edited: "2026-08-20",
    preview: "haoxiang@uchicago.edu \u00b7 LinkedIn \u00b7 GitHub \u00b7 Chicago",
    pinned: true,
    tags: ["links"],
  },
  {
    id: "vanishing-point",
    kind: "art",
    folderId: "art",
    title: "Vanishing Point",
    date: "7/30/26",
    longDate: "July 30, 2026 at 8:15 PM",
    edited: "2026-07-30",
    preview:
      "Human presence is always there but receding\u2014tracing the arc of creative computing toward a point where the maker disappears into the system itself.",
    tags: ["creative-coding", "art"],
  },
];

const projectNotes: Note[] = projects.map((project) => ({
  id: `project-${project.id}`,
  kind: "project",
  folderId: "projects",
  title: project.title,
  date: projectDates[project.id]?.date ?? "",
  longDate: projectDates[project.id]?.longDate ?? "",
  edited: projectDates[project.id]?.edited ?? "2026-01-01",
  preview: project.summary,
  tags: projectTags[project.id] ?? [],
  project,
}));

const trackNotes: Note[] = tracks.map((track) => ({
  id: `track-${track.id}`,
  kind: "track",
  folderId: "music",
  title: track.title,
  date: trackDates[track.id]?.date ?? "",
  longDate: trackDates[track.id]?.longDate ?? "",
  edited: trackDates[track.id]?.edited ?? "2026-01-01",
  preview: track.description,
  tags: ["beats", "sampling"],
  track,
}));

/** All notes, newest edit first — mirrors Notes' default sort. */
export const notes: Note[] = [...staticNotes, ...projectNotes, ...trackNotes].sort(
  (a, b) => b.edited.localeCompare(a.edited),
);

export const allTags: string[] = Array.from(
  new Set(notes.flatMap((note) => note.tags)),
).sort();

export function folderName(folderId: FolderId | "all"): string {
  if (folderId === "all") return "All iCloud";
  return folders.find((folder) => folder.id === folderId)?.name ?? "Notes";
}
