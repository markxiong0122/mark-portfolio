"use client";

import { Icon } from "@/components/notes/Icon";
import { Entry, SectionId, contactLinks, introLetter, sectionName } from "@/content/notes";
import { motion } from "framer-motion";

interface NoteViewProps {
  section: SectionId;
  entry: Entry | null;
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

function IntroLetter() {
  return (
    <>
      <figure className="attachment-image">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, plain attachment */}
        <img src="/images/mark-photo.jpg" alt="Mark Xiong" />
        <figcaption>mark-photo.jpg</figcaption>
      </figure>
      {introLetter.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      <LinkPills links={contactLinks} />
      <p className="note-secondary-line">Based in Chicago</p>
    </>
  );
}

function EntryBody({ entry }: { entry: Entry }) {
  if (entry.kind === "project" && entry.project) {
    const project = entry.project;
    return (
      <>
        <p>{project.summary}</p>
        <p className="note-secondary-line">{project.meta}</p>
        {project.links.length > 0 && <LinkPills links={project.links} />}
        {project.hasCaseStudy && project.content && <CaseStudy content={project.content} />}
      </>
    );
  }

  if (entry.body) {
    return (
      <>
        {entry.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </>
    );
  }

  return <p>{entry.preview}</p>;
}

export function NoteView({ section, entry, onBack }: NoteViewProps) {
  const isIntro = section === "intro";

  return (
    <main className={`note-view${isIntro ? " note-view-intro" : ""}`} aria-label="Content">
      <div className="note-scroll">
        {!isIntro && (
          <button type="button" className="note-back" onClick={onBack}>
            <Icon name="chevron-left" size={16} />
            {sectionName(section)}
          </button>
        )}

        <motion.article
          key={isIntro ? "intro" : entry?.id}
          className="note-article"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          {isIntro ? (
            <>
              <h1 className="note-title">Mark Xiong</h1>
              <div className="note-body">
                <IntroLetter />
              </div>
            </>
          ) : entry ? (
            <>
              <div className="note-date">{entry.longDate}</div>
              <h1 className="note-title">{entry.title}</h1>
              <div className="note-body">
                <EntryBody entry={entry} />
              </div>
            </>
          ) : null}
        </motion.article>
      </div>
    </main>
  );
}
