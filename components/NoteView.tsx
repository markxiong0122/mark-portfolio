"use client";

import { Icon } from "@/components/notes/Icon";
import { Note, bioParagraphs, contactLinks, folderName } from "@/content/notes";
import { motion } from "framer-motion";

interface NoteViewProps {
  note: Note;
  onBack: () => void;
}

function LinkPills({ links }: { links: Array<{ url: string; label: string }> }) {
  return (
    <div className="note-links">
      {links.map((link) => (
        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="note-link-pill">
          <Icon name="globe" size={13} />
          {link.label}
        </a>
      ))}
    </div>
  );
}

/** Renders `**Heading**\nbody` blocks from project case studies. */
function CaseStudy({ content }: { content: string }) {
  return (
    <div className="note-case-study">
      {content.split("\n\n").map((block, index) => {
        const match = block.match(/^\*\*(.+?)\*\*\n?([\s\S]*)$/);
        if (match) {
          return (
            <section key={index}>
              <h3>{match[1]}</h3>
              {match[2] && (
                <p>
                  {match[2].split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < match[2].split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </p>
              )}
            </section>
          );
        }
        return <p key={index}>{block}</p>;
      })}
    </div>
  );
}

function NoteBody({ note }: { note: Note }) {
  switch (note.kind) {
    case "profile":
      return (
        <>
          <figure className="attachment-image">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, plain attachment */}
            <img src="/images/mark-photo.jpg" alt="Mark Xiong" />
            <figcaption>mark-photo.jpg</figcaption>
          </figure>
          {bioParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </>
      );

    case "contact":
      return (
        <>
          <p>
            The fastest way to reach me is email. I&apos;m always up for talking
            about products, beats, or weird ideas at the intersection of the two.
          </p>
          <LinkPills links={contactLinks} />
          <p className="note-secondary-line">Based in Chicago</p>
        </>
      );

    case "project": {
      const project = note.project;
      if (!project) return null;
      return (
        <>
          <p>{project.summary}</p>
          <p className="note-secondary-line">{project.meta}</p>
          {project.links.length > 0 && <LinkPills links={project.links} />}
          {project.hasCaseStudy && project.content && <CaseStudy content={project.content} />}
        </>
      );
    }

    case "track": {
      const track = note.track;
      if (!track) return null;
      return (
        <>
          <p>{track.description}</p>
          <div className="attachment-audio">
            <div className="attachment-audio-icon">
              <Icon name="waveform" size={22} />
            </div>
            <div className="attachment-audio-body">
              <div className="attachment-audio-title">{track.title}.mp3</div>
              <audio controls preload="none" src={track.audioSrc}>
                Your browser does not support the audio element.
              </audio>
            </div>
          </div>
        </>
      );
    }

    case "art":
      return (
        <>
          <p>
            Human presence is always there but receding — tracing the arc of
            creative computing toward a point where the maker disappears into the
            system itself.
          </p>
          <div className="attachment-embed">
            <iframe
              src="/vanishing-point"
              title="Vanishing Point — Progressive Abstraction of Human Presence"
            />
          </div>
        </>
      );
  }
}

export function NoteView({ note, onBack }: NoteViewProps) {
  return (
    <main className="note-view" aria-label="Note content">
      <div className="note-scroll">
        <button type="button" className="note-back" onClick={onBack}>
          <Icon name="chevron-left" size={16} />
          {folderName(note.folderId)}
        </button>

        <motion.article
          key={note.id}
          className="note-article"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          <div className="note-date">{note.longDate}</div>
          <h1 className="note-title">{note.title}</h1>
          <div className="note-body">
            <NoteBody note={note} />
          </div>
        </motion.article>
      </div>
    </main>
  );
}
