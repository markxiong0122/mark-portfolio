"use client";

import { Icon } from "@/components/notes/Icon";
import { FolderId, allTags, folders, notes } from "@/content/notes";

interface SidebarProps {
  activeFolder: FolderId | "all";
  activeTag: string | null;
  onSelectFolder: (folder: FolderId | "all") => void;
  onSelectTag: (tag: string | null) => void;
}

export function Sidebar({ activeFolder, activeTag, onSelectFolder, onSelectTag }: SidebarProps) {
  const countFor = (folderId: FolderId) =>
    notes.filter((note) => note.folderId === folderId).length;

  const tagCount = (tag: string) => notes.filter((note) => note.tags.includes(tag)).length;

  return (
    <aside className="sidebar" aria-label="Folders">
      <div className="sidebar-scroll">
        <div className="sidebar-label">iCloud</div>

        <button
          type="button"
          className={`sidebar-row${activeFolder === "all" && !activeTag ? " is-active" : ""}`}
          onClick={() => onSelectFolder("all")}
        >
          <Icon name="doc" size={16} className="sidebar-row-icon" />
          <span className="sidebar-row-name">All Notes</span>
          <span className="sidebar-row-count">{notes.length}</span>
        </button>

        {folders.map((folder) => (
          <button
            key={folder.id}
            type="button"
            className={`sidebar-row${activeFolder === folder.id && !activeTag ? " is-active" : ""}`}
            onClick={() => onSelectFolder(folder.id)}
          >
            <Icon name="folder" size={16} className="sidebar-row-icon" />
            <span className="sidebar-row-name">{folder.name}</span>
            <span className="sidebar-row-count">{countFor(folder.id)}</span>
          </button>
        ))}

        <div className="sidebar-label">Tags</div>

        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`sidebar-row${activeTag === tag ? " is-active" : ""}`}
            onClick={() => onSelectTag(activeTag === tag ? null : tag)}
          >
            <Icon name="tag" size={14} className="sidebar-row-icon sidebar-tag-icon" />
            <span className="sidebar-row-name">{tag}</span>
            <span className="sidebar-row-count">{tagCount(tag)}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <span className="sidebar-footer-name">Mark Xiong</span>
      </div>
    </aside>
  );
}
