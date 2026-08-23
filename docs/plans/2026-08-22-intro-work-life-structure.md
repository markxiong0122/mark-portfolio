# Intro / Work / Life — Information Architecture

**Date:** 2026-08-22
**Status:** Implementing
**Supersedes:** folder taxonomy in `2026-08-21-apple-notes-redesign-design.md`

## Concept

Keep the Apple Notes window skin (traffic lights, yellow accent, warm dark,
three panes on desktop). Replace the "everything is a note in a folder" object
model with a two-level library plus a pinned billboard.

The site has three sections:

- **Intro** — the landing letter. First-person, short, Elsa-style. Who, what
  now, where. No list. This is the cover.
- **Work** — a timeline. School, jobs, projects, mixed by time (newest first).
  The middle list is the index; the right pane shows the selected entry.
- **Life** — a scrapbook. Small topical notes ("Cooking", "Cat", "NYC"). The
  middle list is a shelf; the right pane shows the selected scrap.

**Pinned** sits at the top of the sidebar, above the sections. It holds 2–4
items that are true right now (e.g. Mapier). Pins are shortcuts into Work or
Life, not copies. This is how the profile stays visibly current.

Music and Art sections are removed. Vanishing Point is removed from the site
(the route stays for now but is no longer linked). Contact lives at the bottom
of the Intro letter; the compose button opens it.

## Layout

### Desktop (≥1025px)

```
┌────────────┬──────────────┬─────────────────────────┐
│ PINNED     │              │                         │
│  Mapier    │              │                         │
│            │              │                         │
│ Intro      │   (none)     │   the letter            │
│ Work       │   timeline   │   one entry, expanded   │
│ Life       │   scraps     │   one scrap             │
└────────────┴──────────────┴─────────────────────────┘
```

- Sidebar: Pinned group, then Intro / Work / Life.
- Intro: middle list hidden, letter spans the remaining width.
- Work / Life: middle list visible, right pane shows selection.

### Tablet (≤1024px)

Sidebar becomes an overlay drawer with scrim. List + page remain.

### Phone (≤760px)

One pane at a time (iPhone Notes drill-down):

- Intro → letter full screen. Sidebar is a ☰ drawer.
- Work / Life → list full screen → tap row → page full screen with
  yellow "‹ Back".
- Pinned lives inside the drawer; tapping a pin jumps straight to that entry.

## Content model

`content/notes.ts` becomes the single source for sections, entries, and pins.

```ts
type SectionId = "intro" | "work" | "life";

interface Entry {
  id: string;
  section: "work" | "life";
  title: string;
  date: string;      // short, list row
  longDate: string;  // centered above title in reader
  edited: string;    // ISO, sort order
  preview: string;   // list row preview line
  pinned?: boolean;
  kind: "project" | "life";
  project?: Project; // for kind "project"
  body?: string;     // for kind "life" (freeform paragraphs)
}
```

- Work entries are derived from `content/projects.ts` (canonical) plus school /
  job entries defined inline.
- Life entries are defined inline (freeform `body`).
- Intro content is a first-person letter defined inline (not an Entry).
- Pinned = `entries.filter(e => e.pinned)`; rendered in the sidebar group.

## Components

- `NotesApp.tsx` — state: `section`, `selectedId`, `query`, `drawerOpen`,
  `mobilePane`. Intro has no list; Work/Life do.
- `Sidebar.tsx` — Pinned group + Intro / Work / Life rows with counts.
- `NoteList.tsx` — reused for Work (timeline) and Life (scraps). No Pinned
  group inside the list anymore (pins live in the sidebar).
- `NoteView.tsx` — renders Intro letter, Work entry (project case study or
  school/job), or Life scrap.
- `Toolbar.tsx` — unchanged except compose opens the Intro letter's contact
  block (scrolls to it) or a dedicated contact view. Simplest: compose opens
  Intro.

## Removed

- Music folder, Art folder, Profile folder, All Notes folder.
- `content/tracks.ts` usage from the UI (file can stay, unlinked).
- Vanishing Point note and its sidebar entry.
- Tags system (already removed).
- Contact as a standalone note (moves into Intro letter).

## Verification

- `npm run lint` clean, `npm run build` clean.
- Browser: desktop three-pane (Work selected), Intro full-width, phone
  drill-down, both themes.
