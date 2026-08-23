"use client";

import { Icon } from "@/components/notes/Icon";
import { Entry, SectionId, pinnedEntries, sections, workEntries, lifeEntries, writingEntries } from "@/content/notes";

interface SidebarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  onSelectEntry: (entry: Entry) => void;
}

const countFor = (sectionId: SectionId) => {
  if (sectionId === "work") return workEntries.length;
  if (sectionId === "life") return lifeEntries.length;
  if (sectionId === "writings") return writingEntries.length;
  return 0;
};

const sectionIcon = (sectionId: SectionId) => {
  if (sectionId === "intro") return "doc";
  if (sectionId === "work") return "folder";
  return "doc";
};

export function Sidebar({ activeSection, onSelectSection, onSelectEntry }: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Sections">
      <div className="sidebar-scroll">
        {pinnedEntries.length > 0 && (
          <>
            <div className="sidebar-label">Pinned</div>
            {pinnedEntries.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="sidebar-row"
                onClick={() => onSelectEntry(entry)}
              >
                <Icon name="pin" size={14} className="sidebar-row-icon" />
                <span className="sidebar-row-name">{entry.title}</span>
              </button>
            ))}
          </>
        )}

        <div className="sidebar-label">iCloud</div>

        {sections.map((section) => (
          <button
            key={section.id}
            type="button"
            className={`sidebar-row${activeSection === section.id ? " is-active" : ""}`}
            onClick={() => onSelectSection(section.id)}
          >
            <Icon name={sectionIcon(section.id)} size={16} className="sidebar-row-icon" />
            <span className="sidebar-row-name">{section.name}</span>
            {section.id !== "intro" && (
              <span className="sidebar-row-count">{countFor(section.id)}</span>
            )}
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <span className="sidebar-footer-name">Mark Xiong</span>
      </div>
    </aside>
  );
}
