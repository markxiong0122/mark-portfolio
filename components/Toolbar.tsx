"use client";

import { Icon } from "@/components/notes/Icon";
import { ThemeToggle } from "@/components/ThemeToggle";

interface ToolbarProps {
  query: string;
  onQueryChange: (query: string) => void;
  onToggleSidebar: () => void;
  onCompose: () => void;
}

const DECORATIVE_TITLE = "Decorative — part of the Notes look";

export function Toolbar({ query, onQueryChange, onToggleSidebar, onCompose }: ToolbarProps) {
  return (
    <header className="toolbar">
      <div className="window-controls" aria-hidden="true">
        <span className="window-dot window-dot-close" />
        <span className="window-dot window-dot-minimize" />
        <span className="window-dot window-dot-zoom" />
      </div>

      <button
        type="button"
        className="toolbar-btn"
        onClick={onToggleSidebar}
        title="Toggle sidebar"
        aria-label="Toggle sidebar"
      >
        <Icon name="sidebar" />
      </button>

      <button type="button" className="toolbar-btn is-decorative" title={DECORATIVE_TITLE} aria-hidden="true" tabIndex={-1}>
        <Icon name="view" />
      </button>
      <button type="button" className="toolbar-btn is-decorative" title={DECORATIVE_TITLE} aria-hidden="true" tabIndex={-1}>
        <Icon name="trash" />
      </button>

      <button
        type="button"
        className="toolbar-btn"
        onClick={onCompose}
        title="New note"
        aria-label="New note (opens Contact)"
      >
        <Icon name="compose" />
      </button>

      <div className="toolbar-group">
        <button type="button" className="toolbar-btn is-decorative" title={DECORATIVE_TITLE} aria-hidden="true" tabIndex={-1}>
          <span className="toolbar-aa">Aa</span>
        </button>
        <button type="button" className="toolbar-btn is-decorative" title={DECORATIVE_TITLE} aria-hidden="true" tabIndex={-1}>
          <Icon name="checklist" />
        </button>
        <button type="button" className="toolbar-btn is-decorative" title={DECORATIVE_TITLE} aria-hidden="true" tabIndex={-1}>
          <Icon name="share" />
        </button>
        <button type="button" className="toolbar-btn is-decorative" title={DECORATIVE_TITLE} aria-hidden="true" tabIndex={-1}>
          <Icon name="more" />
        </button>
      </div>

      <div className="toolbar-spacer" />

      <div className="search-field">
        <Icon name="search" size={13} />
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search all notes"
          aria-label="Search all notes"
        />
      </div>

      <ThemeToggle />
    </header>
  );
}
