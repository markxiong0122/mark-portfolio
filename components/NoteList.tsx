"use client";

import { Icon } from "@/components/notes/Icon";
import { FolderId, Note, folderName } from "@/content/notes";

interface NoteListProps {
  notes: Note[];
  listTitle: string;
  showFolder: boolean;
  selectedId: string;
  onSelect: (note: Note) => void;
  searching: boolean;
}

function NoteRow({
  note,
  selected,
  showFolder,
  onSelect,
}: {
  note: Note;
  selected: boolean;
  showFolder: boolean;
  onSelect: (note: Note) => void;
}) {
  return (
    <li>
      <button
        type="button"
        className={`note-row${selected ? " is-selected" : ""}`}
        onClick={() => onSelect(note)}
        aria-current={selected ? "true" : undefined}
      >
        <span className="note-row-top">
          <span className="note-row-title">{note.title}</span>
          {note.pinned && <Icon name="pin" size={12} className="note-row-pin" />}
        </span>
        <span className="note-row-sub">
          <span className="note-row-date">{note.date}</span>
          <span className="note-row-preview">{note.preview}</span>
        </span>
        {showFolder && (
          <span className="note-row-folder">
            <Icon name="folder" size={10} /> {folderName(note.folderId as FolderId)}
          </span>
        )}
      </button>
    </li>
  );
}

export function NoteList({ notes: visible, listTitle, showFolder, selectedId, onSelect, searching }: NoteListProps) {
  const pinned = visible.filter((note) => note.pinned);
  const rest = visible.filter((note) => !note.pinned);

  return (
    <section className="note-list" aria-label="Notes list">
      <div className="note-list-header">
        <h2>{listTitle}</h2>
      </div>

      <div className="note-list-scroll">
        {pinned.length > 0 && (
          <>
            <div className="list-group-label">
              <Icon name="pin" size={11} /> Pinned
            </div>
            <ul className="note-rows">
              {pinned.map((note) => (
                <NoteRow
                  key={note.id}
                  note={note}
                  selected={note.id === selectedId}
                  showFolder={showFolder}
                  onSelect={onSelect}
                />
              ))}
            </ul>
          </>
        )}

        {rest.length > 0 && (
          <>
            <div className="list-group-label">Notes</div>
            <ul className="note-rows">
              {rest.map((note) => (
                <NoteRow
                  key={note.id}
                  note={note}
                  selected={note.id === selectedId}
                  showFolder={showFolder}
                  onSelect={onSelect}
                />
              ))}
            </ul>
          </>
        )}

        {visible.length === 0 && (
          <div className="note-list-empty">
            {searching ? "No Results" : "No Notes"}
          </div>
        )}
      </div>

      <div className="note-list-count">
        {visible.length === 1 ? "1 Note" : `${visible.length} Notes`}
      </div>
    </section>
  );
}
