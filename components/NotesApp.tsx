"use client";

import { NoteList } from "@/components/NoteList";
import { NoteView } from "@/components/NoteView";
import { Sidebar } from "@/components/Sidebar";
import { Toolbar } from "@/components/Toolbar";
import { FolderId, Note, folderName, notes } from "@/content/notes";
import { useMemo, useState } from "react";

export function NotesApp() {
  const [activeFolder, setActiveFolder] = useState<FolderId | "all">("all");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("about-me");
  // Two booleans instead of one: the desktop pane and the <=1024px drawer have
  // opposite default visibility, and a single shared flag would flash open on load.
  const [desktopSidebar, setDesktopSidebar] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<"list" | "note">("list");

  const visibleNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((note) => {
      if (activeTag && !note.tags.includes(activeTag)) return false;
      if (!activeTag && activeFolder !== "all" && note.folderId !== activeFolder) return false;
      if (q && !`${note.title} ${note.preview}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [activeFolder, activeTag, query]);

  const selectedNote = notes.find((note) => note.id === selectedId) ?? notes[0];

  const listTitle = activeTag ? `#${activeTag}` : folderName(activeFolder);

  const toggleSidebar = () => {
    if (window.matchMedia("(max-width: 1024px)").matches) {
      setDrawerOpen((open) => !open);
    } else {
      setDesktopSidebar((open) => !open);
    }
  };

  const selectFolder = (folder: FolderId | "all") => {
    setActiveFolder(folder);
    setActiveTag(null);
    setDrawerOpen(false);
    setMobilePane("list");
  };

  const selectTag = (tag: string | null) => {
    setActiveTag(tag);
    setDrawerOpen(false);
    setMobilePane("list");
  };

  const selectNote = (note: Note) => {
    setSelectedId(note.id);
    setMobilePane("note");
  };

  // "Compose" opens the Contact note — the honest portfolio equivalent of a new note.
  const compose = () => {
    setSelectedId("contact");
    setMobilePane("note");
  };

  const className = [
    "notes-app",
    desktopSidebar ? "" : "sidebar-collapsed",
    drawerOpen ? "drawer-open" : "",
    mobilePane === "note" ? "show-note" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <Toolbar
        query={query}
        onQueryChange={setQuery}
        onToggleSidebar={toggleSidebar}
        onCompose={compose}
      />
      <div className="notes-body">
        <Sidebar
          activeFolder={activeFolder}
          activeTag={activeTag}
          onSelectFolder={selectFolder}
          onSelectTag={selectTag}
        />
        <div className="sidebar-scrim" onClick={() => setDrawerOpen(false)} aria-hidden="true" />
        <NoteList
          notes={visibleNotes}
          listTitle={listTitle}
          showFolder={activeFolder === "all" && !activeTag}
          selectedId={selectedId}
          onSelect={selectNote}
          searching={query.trim().length > 0}
        />
        <NoteView note={selectedNote} onBack={() => setMobilePane("list")} />
      </div>
    </div>
  );
}
