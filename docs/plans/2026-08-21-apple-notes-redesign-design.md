# Apple Notes Redesign — Aesthetics Definition & Design

**Date:** 2026-08-21
**Status:** Implemented (see branch `cursor/apple-notes-redesign-7558`)
**Supersedes:** `2026-03-11-grid-rebellion-redesign-design.md`

## Concept

The portfolio becomes a pixel-faithful recreation of **Apple Notes on macOS** — a
three-pane productivity-app window. Every portfolio artifact (bio, project, track,
experiment) is a *note*. The visitor uses the site exactly like Notes: pick a folder,
scan a list of titles with dates and preview lines, read the selected note.

The prior design (Grid Rebellion) was a scroll-driven editorial experience. This
redesign replaces it wholesale: no scroll-jacked hero, no pinned sections. The
metaphor shifts from "magazine you scroll" to "app you use."

## Design Language

### Layout — three panes inside one app window

```
┌──────────────────────────────────────────────────────────┐
│ ●●●  toolbar: sidebar ▸ list/gallery ▸ trash compose Aa  │
│       checklist share … [search]              ☾/☀ toggle  │
├────────────┬──────────────────┬──────────────────────────┤
│ SIDEBAR    │ NOTES LIST       │ NOTE CONTENT             │
│ iCloud     │  Pinned          │  centered date           │
│ ▸ All Notes│  ● About Me      │  # Note Title            │
│ ▸ Profile  │  ─────────────   │  body text…              │
│ ▸ Projects │  Today           │  [link pill] [audio]     │
│ ▸ Music    │  ○ Resté         │                          │
│ ▸ Art      │  ○ Snowmap       │                          │
│ Tags       │  ○ …             │                          │
│ #design    │   5 Notes        │                          │
└────────────┴──────────────────┴──────────────────────────┘
```

- **Traffic-light dots** (red/yellow/green) at the far left of the toolbar sell the
  macOS window illusion. Purely decorative, hidden on touch layouts.
- **Toolbar** carries authentic Notes glyphs: sidebar toggle, list/gallery toggle,
  trash, compose (pencil-square), Aa format, checklist, share, ellipsis — plus a
  working **search field** (filters the list) and the **theme toggle** (the one
  deliberate extension of the Notes chrome, standing in for System Settings).
- **Pane widths:** sidebar 220px, list 300px, content fluid (max ~720px measure
  centered with generous padding). Hairline 0.5px separators between panes.

### Color — two themes, token-driven

All colors are CSS custom properties on `:root[data-theme="light"|"dark"]`.
`color-scheme` is set per theme so native controls (scrollbars, the `<audio>`
element) match.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--accent` | `#d9a404` | `#ffd60a` | Toolbar glyphs, folder icons, pin glyph — Notes' signature yellow |
| `--accent-text` | `#9a7400` | `#f5d90a` | Links & interactive text (darker in light for contrast) |
| `--selection` | yellow @ 20% | yellow @ 25% | Selected note row — the unmistakable yellow highlight |
| `--sidebar-bg` | `#f3f2ef` | `#232220` | Translucent-warm gray sidebar |
| `--list-bg` | `#ffffff` | `#1c1b19` | Notes list pane |
| `--content-bg` | `#ffffff` | `#161514` | Reading surface (near-black warm, not pure black) |
| `--text` | `#1d1c1a` | `#f2efe9` | Primary text, warm-tinted both ways |
| `--text-secondary` | `#8a867e` | `#98938a` | Dates, previews, counts |
| `--separator` | black @ 8% | white @ 8% | Hairlines |
| `--attachment-bg` | `#f7f6f3` | `#262522` | Link pills, audio attachment cards, embedded media wells |

Dark mode is **warm dark** (desaturated brown-grays), matching Notes — never pure
black, never blue-gray.

### Typography

- System stack only: `-apple-system, BlinkMacSystemFont, "SF Pro Text",
  "SF Pro Display", "Segoe UI", Roboto, sans-serif`. No webfonts. Instant load,
  native feel on every platform.
- **Note title** in reader: 28px/700, tight tracking — matches Notes' first-line
  title style.
- **List rows:** 13px semibold title, 12px date, 12px secondary preview line,
  clipped to two lines ("title / date / preview" exactly like Notes).
- **Reader date:** 11px, centered, secondary color, directly above the title
  (macOS Notes signature detail).
- Body: 15px/1.55. UI chrome: 11–13px.

### Content mapping

| Portfolio content | Becomes |
|---|---|
| Bio (3 paragraphs + photo) | Pinned note **"About Me"** in Profile folder; photo rendered as a rounded image attachment |
| 5 projects | Notes in **Projects**; case-study `**Heading**` markup → bold section headings; project links → yellow-underlined pills, Notes-link style |
| 3 music tracks | Notes in **Music**; audio rendered as an attachment card with native player |
| Vanishing Point embed | Note in **Art**; iframe in a rounded attachment well |
| Footer contact links | **"Contact"** pinned note with mail/LinkedIn/GitHub link pills |

Notes carry hardcoded "edited" dates (Today / Yesterday / weekday / M/D/YY style)
for list realism. Pinned notes sit in a **Pinned** group with the pin glyph,
exactly like Notes.

### Interaction

- Folder click → filters list; list click → selects note (yellow highlight);
  content swaps with a 150ms fade/slide (Framer Motion, reduced-motion safe).
- Search filters by title + preview across all folders ("All iCloud" behavior).
- Tags in sidebar are live filters.
- Theme: `prefers-color-scheme` default, persisted override in `localStorage`,
  applied by an inline pre-paint script (no FOUC). Toggle button in toolbar.
- **Responsive:** ≤1024px sidebar collapses behind the sidebar-toggle button;
  ≤760px single-pane iPhone-Notes behavior — list ↔ note navigation with a
  yellow "‹ Back" affordance.
- Deliberately non-functional chrome (trash, compose, Aa, checklist, share,
  ellipsis) renders with a disabled-ish dimmed state and tooltip — they exist to
  complete the illusion, and honest affordance beats fake buttons that "work."

### What is removed

Grid overlay, grain overlay, pinned-scroll hero, section numbers, Clash Display /
Cormorant / JetBrains Mono, duotone photo treatment, `GridOverlay` component,
all scroll-linked transforms. Framer Motion stays only for the note-switch fade.

## Architecture

```
app/
├── layout.tsx            # system font stack, theme bootstrap script, metadata
├── page.tsx              # renders <NotesApp/> (server component shell)
└── globals.css           # full design system: tokens + both themes + pane styles
components/
├── NotesApp.tsx          # state: folder, tag, query, selected note, mobile pane
├── Sidebar.tsx           # folders + tags + counts
├── NoteList.tsx          # pinned/today/etc groups, rows, count footer
├── NoteView.tsx          # date-over-title header, per-kind body renderer
├── Toolbar.tsx           # window dots, glyphs, search, ThemeToggle
├── ThemeToggle.tsx       # light/dark cycle + localStorage
└── notes/                # small presentational pieces (LinkPill, AudioAttachment…)
content/
├── projects.ts           # unchanged — source of truth
├── tracks.ts             # unchanged — source of truth
└── notes.ts              # NEW: adapts projects/tracks/bio into Note[] + folders,
                          #      dates, previews, pinned, tags
```

`content/notes.ts` is the only place content mapping lives; the old content files
stay canonical so future edits follow the existing documented workflow.

## Verification

- `npm run lint` clean, `npm run build` clean.
- Visual: dev server screenshots in **both themes** (desktop three-pane + mobile
  single-pane) attached to the PR as the preview.
