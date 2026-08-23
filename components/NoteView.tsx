"use client";

import { Icon } from "@/components/notes/Icon";
import { Entry, SectionId, contactLinks, introLetter, sectionName } from "@/content/notes";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

interface NoteViewProps {
  section: SectionId;
  entry: Entry | null;
  onBack: () => void;
  onOpenEntry: (entryId: string) => void;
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

/** Renders intro paragraphs, turning `[label](entry:id)` into in-app note links. */
function IntroLetter({ onOpenEntry }: { onOpenEntry: (entryId: string) => void }) {
  return (
    <>
      {introLetter.map((paragraph, index) => (
        <p key={index}>
          {paragraph.split(/(\[[^\]]+\]\(entry:[^)]+\))/g).map((part, i) => {
            const match = part.match(/^\[([^\]]+)\]\(entry:([^)]+)\)$/);
            if (!match) return part;
            return (
              <button
                key={i}
                type="button"
                className="note-inline-link"
                onClick={() => onOpenEntry(match[2])}
              >
                {match[1]}
              </button>
            );
          })}
        </p>
      ))}
      <LinkPills links={contactLinks} />
      <p className="note-secondary-line">Based in Emeryville &amp; Chicago</p>
    </>
  );
}

/** Horizontal photo strip. Translates vertical mouse-wheel deltas so the
 *  carousel scrolls on desktop; native touch/trackpad already work. */
function Carousel({ images, title }: { images: string[]; title: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const canScroll =
        (e.deltaY > 0 && el.scrollLeft < el.scrollWidth - el.clientWidth - 1) ||
        (e.deltaY < 0 && el.scrollLeft > 0);
      if (!canScroll) return;
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div className="attachment-carousel" ref={ref}>
      {images.map((src) => (
        // eslint-disable-next-line @next/next/no-img-element -- static export, plain attachment
        <img key={src} src={src} alt={`${title} photo`} loading="lazy" />
      ))}
    </div>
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
        {entry.images && entry.images.length > 0 && (
          <Carousel images={entry.images} title={entry.title} />
        )}
      </>
    );
  }

  return <p>{entry.preview}</p>;
}

export function NoteView({ section, entry, onBack, onOpenEntry }: NoteViewProps) {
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
                <IntroLetter onOpenEntry={onOpenEntry} />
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
