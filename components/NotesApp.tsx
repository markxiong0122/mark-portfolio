"use client";

import { NoteList } from "@/components/NoteList";
import { NoteView } from "@/components/NoteView";
import { Sidebar } from "@/components/Sidebar";
import { Toolbar } from "@/components/Toolbar";
import { Entry, SectionId, allEntries, entriesForSection, sectionName } from "@/content/notes";
import { useMemo, useState } from "react";

export function NotesApp() {
  const [activeSection, setActiveSection] = useState<SectionId>("intro");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [desktopSidebar, setDesktopSidebar] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<"list" | "note">("list");

  const sectionEntries = useMemo(() => entriesForSection(activeSection), [activeSection]);

  const visibleEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sectionEntries;
    return sectionEntries.filter((entry) =>
      `${entry.title} ${entry.preview}`.toLowerCase().includes(q),
    );
  }, [sectionEntries, query]);

  const selectedEntry: Entry | null =
    activeSection === "intro"
      ? null
      : (sectionEntries.find((entry) => entry.id === selectedId) ?? sectionEntries[0] ?? null);

  const listTitle = sectionName(activeSection);

  const toggleSidebar = () => {
    if (window.matchMedia("(max-width: 1024px)").matches) {
      setDrawerOpen((open) => !open);
    } else {
      setDesktopSidebar((open) => !open);
    }
  };

  const selectSection = (section: SectionId) => {
    setActiveSection(section);
    setQuery("");
    setDrawerOpen(false);
    setMobilePane(section === "intro" ? "note" : "list");
    if (section === "intro") {
      setSelectedId(null);
    } else {
      const first = entriesForSection(section)[0];
      setSelectedId(first?.id ?? null);
    }
  };

  const selectEntry = (entry: Entry) => {
    setActiveSection(entry.section);
    setSelectedId(entry.id);
    setDrawerOpen(false);
    setMobilePane("note");
  };

  const openEntryById = (entryId: string) => {
    const entry = allEntries.find((candidate) => candidate.id === entryId);
    if (entry) selectEntry(entry);
  };

  const compose = () => {
    setActiveSection("intro");
    setSelectedId(null);
    setMobilePane("note");
  };

  const hasList = activeSection !== "intro";

  const className = [
    "notes-app",
    desktopSidebar ? "" : "sidebar-collapsed",
    drawerOpen ? "drawer-open" : "",
    hasList ? "" : "no-list",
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
          activeSection={activeSection}
          onSelectSection={selectSection}
          onSelectEntry={selectEntry}
        />
        <div className="sidebar-scrim" onClick={() => setDrawerOpen(false)} aria-hidden="true" />
        {hasList && (
          <NoteList
            entries={visibleEntries}
            listTitle={listTitle}
            selectedId={selectedId}
            onSelect={selectEntry}
            searching={query.trim().length > 0}
          />
        )}
        <NoteView
          section={activeSection}
          entry={selectedEntry}
          onBack={() => setMobilePane("list")}
          onOpenEntry={openEntryById}
        />
      </div>
    </div>
  );
}
