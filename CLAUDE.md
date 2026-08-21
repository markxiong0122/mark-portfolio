# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

- `npm run dev` - Start the development server on http://localhost:3000
- `npm run build` - Build the production application (static export)
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint to check code quality

## Project Architecture

This is a Next.js 16 portfolio site for Mark Xiong, styled as a pixel-faithful
**Apple Notes (macOS) three-pane window**: sidebar of folders, a notes list, and
a note reader. Every portfolio artifact (bio, project, track, experiment) is a
"note". The full aesthetic spec lives in
`docs/plans/2026-08-21-apple-notes-redesign-design.md`.

### Tech Stack
- **Next.js 16** with App Router (app directory structure), static export
- **React 19** with TypeScript
- **Framer Motion** for the note-switch fade only
- **Tailwind CSS 4** (directives kept) + a custom CSS-variable design system in `globals.css`

### Project Structure

```
app/
├── page.tsx                # Server shell rendering <NotesApp/>
├── layout.tsx              # Metadata + pre-paint theme bootstrap script
├── globals.css             # Design tokens (light/dark) + all pane styles
└── vanishing-point/        # Route serving the p5 embed HTML

components/
├── NotesApp.tsx            # State: folder, tag, query, selection, panes
├── Toolbar.tsx             # Traffic lights, glyph buttons, search, ThemeToggle
├── Sidebar.tsx             # iCloud folders + tags with counts
├── NoteList.tsx            # Pinned/Notes groups, rows, count footer
├── NoteView.tsx            # Centered-date header + per-kind note body
├── ThemeToggle.tsx         # useSyncExternalStore over <html data-theme>
└── notes/Icon.tsx          # SF Symbols-flavored SVG glyph set

content/
├── projects.ts             # Project data (canonical)
├── tracks.ts               # Music track data (canonical)
└── notes.ts                # Adapts projects/tracks/bio into Note[] + folders,
                            # dates, previews, pinned flags, tags
```

### Key Architecture Patterns

**Theming**: All colors are CSS custom properties on `:root[data-theme="light"|"dark"]`.
An inline script in `layout.tsx` applies `localStorage` / `prefers-color-scheme`
before first paint (no FOUC) and sets `color-scheme` so native controls (the
`<audio>` player, scrollbars) match. `ThemeToggle` reads the attribute via
`useSyncExternalStore` + `MutationObserver` — it never duplicates theme state.

**Content Management**: Static content lives in `content/`. `projects.ts` and
`tracks.ts` stay canonical; `content/notes.ts` is the single adapter that maps
them (plus bio/contact/art entries) into the `Note` shape the UI consumes. To
change what appears on the site, edit `notes.ts` (or the canonical files) — no
component changes needed.

**Responsive panes**: ≥1025px three panes (sidebar collapsible), ≤1024px sidebar
becomes an overlay drawer with scrim, ≤760px single-pane iPhone-Notes navigation
(list ↔ note, yellow "‹ back"). Pane visibility is driven by classes on
`.notes-app` + media queries, not JS layout.

**Styling Approach**: Plain CSS classes in `globals.css` keyed off the tokens;
no webfonts — the system stack (`-apple-system`…) is the typeface, which is the
point of the Apple mimicry.

### TypeScript Configuration

- Path alias `@/*` maps to root directory for imports
- Strict mode enabled
- Uses Next.js TypeScript plugin for enhanced type checking

### Adding New Content

To add a note: add an entry in `content/notes.ts` (or append to
`projects.ts` / `tracks.ts`, which the adapter picks up automatically).

To add a folder or tag: extend `folders` / note `tags` in `content/notes.ts`;
sidebar counts and filtering update automatically.
