"use client";

import { Entry } from "@/content/notes";

interface NoteListProps {
  entries: Entry[];
  listTitle: string;
  selectedId: string | null;
  onSelect: (entry: Entry) => void;
  searching: boolean;
}

function NoteRow({
  entry,
  selected,
  onSelect,
}: {
  entry: Entry;
  selected: boolean;
  onSelect: (entry: Entry) => void;
}) {
  return (
    <li>
      <button
        type="button"
        className={`note-row${selected ? " is-selected" : ""}`}
        onClick={() => onSelect(entry)}
        aria-current={selected ? "true" : undefined}
      >
        <span className="note-row-top">
          <span className="note-row-title">{entry.title}</span>
        </span>
        <span className="note-row-sub">
          <span className="note-row-date">{entry.date}</span>
          <span className="note-row-preview">{entry.preview}</span>
        </span>
      </button>
    </li>
  );
}

export function NoteList({ entries, listTitle, selectedId, onSelect, searching }: NoteListProps) {
  return (
    <section className="note-list" aria-label="Entries list">
      <div className="note-list-header">
        <h2>{listTitle}</h2>
      </div>

      <div className="note-list-scroll">
        {entries.length > 0 && (
          <ul className="note-rows">
            {entries.map((entry) => (
              <NoteRow
                key={entry.id}
                entry={entry}
                selected={entry.id === selectedId}
                onSelect={onSelect}
              />
            ))}
          </ul>
        )}

        {entries.length === 0 && (
          <div className="note-list-empty">
            {searching ? "No Results" : "No Entries"}
          </div>
        )}
      </div>

      <div className="note-list-count">
        {entries.length === 1 ? "1 Entry" : `${entries.length} Entries`}
      </div>
    </section>
  );
}
