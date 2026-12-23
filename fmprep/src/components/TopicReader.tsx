/**
 * The topic reader.
 *
 * One topic, whole, in reading order: definition, the sections, the tables,
 * the red flags, the pearls, then the written-paper questions and the MCQs
 * that belong to it. Nothing is hidden behind a tab that a tired reader would
 * never open — the long material is simply further down the page.
 */
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { getTopic, neighbours, subjectIdForTopic } from "../content/index";
import {
  getVersion,
  isBookmarked,
  markTopicRead,
  subscribe,
  toggleBookmark,
  updateSettings,
  getState,
} from "../lib/store";
import { BackBar, Callout, Chip, FrequencyChip, SectionBlock, TableBlock, RichText } from "./ui";
import TheoryAnswer from "./TheoryAnswer";
import DiagramBlock from "./DiagramBlock";
import { ensureDiagrams } from "../diagrams/index";
import { ensureRevision, type TopicRevision } from "../revision/index";
import { colorVars } from "../lib/hues";
import { placeVisuals } from "../lib/placeVisuals";

/** A chart or a table, so both can be placed by the same rule. */
type Visual =
  | { heading: string; diagram: Diagram; table?: undefined }
  | { heading: string; table: NoteTable; diagram?: undefined };

/* Rapid revision, at the end of the topic: the whole topic as colour-coded
   cards (one colour per kind of fact, so the eye finds "treatment" or "red
   flags" without reading), then the high-yield flow charts, then what changed
   in the latest guideline pass. */
const REV_INKS: [RegExp, string, string][] = [
  [/latest|update|change|guideline/i, "#8a5a00", "#fbf1d9"],
  [/pearl|one-liner|exam one|exam tip|remember|mnemonic/i, "#14532d", "#eaf5e4"],
  [/red flag|refer|emergenc|complicat|danger/i, "#b42318", "#fdecea"],
  [/defin|what it is|concept/i, "#0f3460", "#e8eef7"],
  [/classif|staging|grad|type/i, "#4a1259", "#f2e9f4"],
  [/aetiol|etiol|cause|risk factor|epidem|burden/i, "#4a3018", "#f5ede3"],
  [/patho|mechan/i, "#0d4a44", "#e5f2f0"],
  [/history|symptom|examination|sign|clinical|present/i, "#14532d", "#e8f3ec"],
  [/investig|diagnos|criteria|\btests?\b|\blabs?\b|imaging|screen/i, "#7a2e08", "#fbeee4"],
  [/treat|manag|drug|first line|second|escalat|dose|therap|device|procedure|how to/i, "#7a1220", "#f8e8ea"],
  [/follow|monitor|prevent|programme|special|pregnan|child|elderly/i, "#1f4e79", "#e7eff7"],
];
function revInk(label: string): [string, string] {
  for (const [re, ink, wash] of REV_INKS) if (re.test(label)) return [ink, wash];
  return ["#3d3428", "#f3ece0"];
}

/* A revision table read on a phone without swiping: each row becomes a card
   titled by its first cell, the other columns as labelled lines. */
function RevisionTable({ table }: { table: NoteTable }) {
  const [ink] = revInk(table.heading);
  return (
    <section className="rounded-xl border bg-white/70" style={{ borderColor: "#e3cda8" }}>
      <h4 className="rounded-t-xl px-3.5 py-2.5 text-[15.5px] font-bold text-white" style={{ background: ink }}>
        {table.heading}
      </h4>
      <div className="flex flex-col gap-2 p-2.5">
        {table.rows.map((row, i) => (
          <div key={i} className="rounded-lg border px-3 py-2" style={{ borderColor: ink + "30", background: i % 2 ? "#fbf5ea" : "#fffdf8" }}>
            <p className="text-[15.5px] font-bold leading-snug" style={{ color: ink }}>
              <RichText text={row[0]} />
            </p>
            <dl className="mt-1 flex flex-col gap-0.5">
              {row.slice(1).map((cell, j) => (
                <div key={j} className="text-[14.5px] leading-[1.5] text-slate-900">
                  <dt className="inline text-[12px] font-bold uppercase tracking-wide text-slate-500">{table.columns[j + 1]}: </dt>
                  <dd className="inline">
                    <RichText text={cell} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}

/* Revision notes: one heading per part of the answer, short points with
   room to breathe, then the tables. Written to be read, not decoded. */
function RevisionNotesView({ notes }: { notes: NonNullable<TopicRevision["notes"]> }) {
  return (
    <div className="flex flex-col gap-4">
      {notes.sections.map((sec, i) => {
        const [ink, wash] = revInk(sec.title);
        return (
          <section key={i} className="rounded-xl border bg-white/70" style={{ borderColor: ink + "40", borderLeft: `5px solid ${ink}` }}>
            <h4 className="flex items-center gap-2 px-3.5 pt-3 text-[16px] font-bold" style={{ color: ink }}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] text-white" style={{ background: ink }}>
                {i + 1}
              </span>
              {sec.title}
            </h4>
            <ul className="px-3.5 pb-3 pt-2">
              {sec.points.map((pt, j) => (
                <li key={j} className="flex gap-2.5 py-1.5 text-[15.5px] leading-[1.6] text-slate-900" style={j ? { borderTop: `1px dashed ${wash === "#f3ece0" ? "#e3cda8" : ink + "26"}` } : undefined}>
                  <span aria-hidden className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: ink }} />
                  <span className="min-w-0"><RichText text={pt} /></span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {notes.tables.map((t, i) => (
        <RevisionTable key={`t${i}`} table={t} />
      ))}
      {notes.remember && notes.remember.length > 0 && (
        <Callout tone="pearl" title="Remember for the exam" items={notes.remember} />
      )}
    </div>
  );
}

function RevisionBlock({ revision, title }: { revision: TopicRevision; title: string }) {
  const cols = revision.master.columns;
  return (
    <section id="rapid-revision" className="mt-12 scroll-mt-16">
      <div className="rounded-t-2xl px-4 py-3.5 text-white" style={{ background: "linear-gradient(135deg, #14532d, #0f3460)" }}>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-85">Rapid revision</p>
        <h2 className="mt-0.5 text-[1.25em] font-bold leading-snug">{title} - the whole topic in one go</h2>
        {revision.checked && <p className="mt-1 text-[12px] opacity-85">Last updated: {revision.checked} · confirm doses at the source before clinical use</p>}
      </div>
      <div className="rounded-b-2xl border-2 border-t-0 p-3" style={{ borderColor: "#d9c7a6", background: "var(--card)" }}>
        {revision.notes ? (
          <RevisionNotesView notes={revision.notes} />
        ) : (
        <>
        <h3 className="px-1 pt-1 text-[13px] font-bold uppercase tracking-wider" style={{ color: "var(--head)" }}>
          Master table
        </h3>
        <ol className="mt-2 flex flex-col gap-2">
          {revision.master.rows.map((row, i) => {
            const [ink, wash] = revInk(row[0]);
            return (
              <li key={i} className="overflow-hidden rounded-xl border" style={{ borderColor: ink + "33", background: wash }}>
                <div className="flex items-center gap-2 px-3 py-1.5 text-white" style={{ background: ink }}>
                  <span className="font-mono text-[11px] opacity-80">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[13.5px] font-bold leading-snug">{row[0]}</span>
                </div>
                <div className="px-3 py-2.5 text-[15px] leading-[1.6] text-slate-900">
                  {row.slice(1).map((cell, j) => (
                    <p key={j} className={j ? "mt-1.5" : ""}>
                      {cols.length > 2 && <b className="mr-1 text-[12px] uppercase" style={{ color: ink }}>{cols[j + 1]}:</b>}
                      <RichText text={cell} />
                    </p>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
        </>
        )}

        {revision.flows.length > 0 && (
          <>
            <h3 className="mt-6 px-1 text-[13px] font-bold uppercase tracking-wider" style={{ color: "var(--head)" }}>
              High-yield flow charts
            </h3>
            <div className="mt-2 flex flex-col gap-4">
              {revision.flows.map((d, i) => (
                <div key={i} className="rounded-xl border bg-white/60 p-2" style={{ borderColor: "#e3cda8" }}>
                  <p className="px-1 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Flow chart {i + 1}</p>
                  <DiagramBlock diagram={d} />
                </div>
              ))}
            </div>
          </>
        )}

        {revision.updated && revision.updated.length > 0 && (
          <div className="mt-6">
            <Callout tone="pearl" title="What changed in the latest guidelines" items={revision.updated} />
          </div>
        )}
      </div>
    </section>
  );
}

function Visual({ visual }: { visual: Visual }) {
  return visual.diagram ? (
    <DiagramBlock diagram={visual.diagram} />
  ) : (
    <TableBlock table={visual.table} />
  );
}
import type { Diagram, NoteTable } from "../lib/types";

function slug(text: string, i: number): string {
  return `sec-${i}-${text.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 32)}`;
}

export default function TopicReader({
  topicId,
  onBack,
  onOpenTopic,
  onPractise,
}: {
  topicId: string;
  onBack: () => void;
  onOpenTopic: (id: string) => void;
  onPractise: (topicId: string) => void;
}) {
  useSyncExternalStore(subscribe, getVersion);
  const found = getTopic(topicId);
  const { readerScale, readerSerif } = getState().settings;
  const [openTheory, setOpenTheory] = useState<string | null>(null);
  const [showAnswers, setShowAnswers] = useState<Record<string, boolean>>({});
  const [diagrams, setDiagrams] = useState<Diagram[]>([]);
  const [revision, setRevision] = useState<TopicRevision | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);

  /* Charts and tables are placed beside the section they are about rather than
     banked at the top and bottom of the topic. */
  const placed = useMemo(() => {
    const sections = found?.topic.sections ?? [];
    const visuals: Visual[] = [
      ...diagrams.map((d) => ({ heading: d.heading, diagram: d }) as Visual),
      ...((found?.topic.tables ?? []).map((t) => ({ heading: t.heading, table: t }) as Visual)),
    ];
    return placeVisuals(sections, visuals);
  }, [found, diagrams]);

  useEffect(() => {
    markTopicRead(topicId, Date.now());
    topRef.current?.scrollIntoView({ block: "start" });
    setOpenTheory(null);
    setShowAnswers({});
  }, [topicId]);

  // Diagrams live in their own chunk, so a topic that has none costs nothing.
  useEffect(() => {
    let live = true;
    const subjectId = subjectIdForTopic(topicId);
    if (!subjectId) return;
    ensureDiagrams(subjectId).then((set) => {
      if (live) setDiagrams(set[topicId] ?? []);
    });
    setRevision(null);
    ensureRevision(subjectId).then((set) => {
      if (live) setRevision(set[topicId] ?? null);
    });
    return () => {
      live = false;
    };
  }, [topicId]);

  const near = useMemo(() => neighbours(topicId), [topicId]);

  if (!found) {
    return (
      <div className="mx-auto max-w-3xl px-3 py-5 md:px-6">
        <BackBar onBack={onBack} label="Back" />
        <p className="mt-6 text-sm text-slate-600">That topic is no longer in the library.</p>
      </div>
    );
  }

  const { topic, subjectTitle } = found;
  const bookmarked = isBookmarked(topic.id);

  return (
    <div
      className="subject-theme mx-auto max-w-[42rem] px-3 py-5 md:px-6"
      style={{
        fontSize: `${(readerScale * 1.1).toFixed(3)}rem`,
        // The reading face is the serif; the toggle drops back to the UI sans
        // for anyone who prefers it. Both stacks are system fonts, so the
        // installed app renders them with no network.
        fontFamily: readerSerif ? "var(--font-read)" : "var(--font-ui)",
        // Everything below takes its colour from the subject.
        ...colorVars(subjectIdForTopic(topicId)),
      }}
    >
      <div ref={topRef} />
      <BackBar
        onBack={onBack}
        label={subjectTitle}
        right={
          <>
            <button
              type="button"
              aria-label="Smaller text"
              onClick={() => updateSettings({ readerScale: Math.max(0.9, Number((readerScale - 0.1).toFixed(2))) })}
              className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[13px] font-bold text-slate-700"
            >
              A-
            </button>
            <button
              type="button"
              aria-label="Larger text"
              onClick={() => updateSettings({ readerScale: Math.min(1.5, Number((readerScale + 0.1).toFixed(2))) })}
              className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[15px] font-bold text-slate-700"
            >
              A+
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ readerSerif: !readerSerif })}
              className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[13px] font-semibold text-slate-700"
            >
              {readerSerif ? "Sans" : "Serif"}
            </button>
            <button
              type="button"
              onClick={() => toggleBookmark(topic.id)}
              aria-pressed={bookmarked}
              className={`rounded-lg border px-2 py-1.5 text-[13px] font-semibold ${
                bookmarked ? "border-amber-300 bg-amber-100 text-amber-900" : "border-slate-300 bg-white text-slate-700"
              }`}
            >
              {bookmarked ? "★ Saved" : "☆ Save"}
            </button>
          </>
        }
      />

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <FrequencyChip frequency={topic.frequency} />
          <Chip>{subjectTitle}</Chip>
        </div>
        <h1 className="mt-3 text-[1.5em] font-bold leading-tight tracking-tight text-slate-900">{topic.title}</h1>
        {/* The topic's opening statement, matching the web page: near-black
            on a mint ground behind a green rule, so it reads as the lead
            rather than as the first of the points. */}
        <p
          className="mt-3 rounded-r-lg p-4 text-[1.05em] font-medium leading-[1.62]"
          style={{
            background: "var(--mint)",
            borderLeft: "4px solid var(--head)",
            color: "var(--ink)",
          }}
        >
          <RichText text={topic.oneLiner} />
        </p>
      </header>

      {topic.sections.length > 1 && (
        <nav aria-label="Sections" className="mt-5 flex flex-wrap gap-2">
          {topic.sections.map((s, i) => (
            <a
              key={i}
              href={`#${slug(s.heading, i)}`}
              className="rounded-lg bg-slate-100 px-3 py-1.5 text-[13px] font-semibold leading-snug text-slate-700 hover:bg-slate-200"
            >
              {s.heading}
            </a>
          ))}
        </nav>
      )}

      {revision && (
        <a href="#rapid-revision" className="mt-4 block rounded-xl px-4 py-3 text-center text-[14px] font-bold text-white shadow-sm" style={{ background: "linear-gradient(135deg, #14532d, #0f3460)" }}>
          Jump to rapid revision - master table and flow charts
        </a>
      )}

      <article className="mt-5">
        {placed.opener.length > 0 && (
          <section className="mt-8">
            <h3
              className="flex items-baseline gap-3 pb-2.5 text-[1.2em] font-bold leading-snug tracking-tight text-slate-900"
              style={{ borderBottom: "2px solid var(--acc-rule)" }}
            >
              <span
                aria-hidden
                className="shrink-0 rounded px-2 py-1 font-mono text-[12px] leading-none text-white"
                style={{ background: "var(--acc)" }}
              >
                00
              </span>
              At a glance
            </h3>
            {placed.opener.map((v, i) => (
              <Visual key={i} visual={v} />
            ))}
          </section>
        )}
        {topic.sections.map((section, i) => (
          <div key={i}>
            <SectionBlock section={section} id={slug(section.heading, i)} index={i + 1} />
            {placed.after[i].length > 0 && (
              <div
                className="mt-6 flex flex-col gap-4 pt-5"
                style={{ borderTop: "1px dashed var(--acc-rule)" }}
              >
                {placed.after[i].map((v, j) => (
                  <Visual key={j} visual={v} />
                ))}
              </div>
            )}
          </div>
        ))}
        <Callout tone="danger" title="Red flags — refer or admit" items={topic.redFlags} />
        <Callout tone="pearl" title="Exam pearls" items={topic.pearls} />
      </article>

      {revision && <RevisionBlock revision={revision} title={topic.title.split(":")[0]} />}

      {topic.theory && topic.theory.length > 0 && (
        <section className="mt-8">
          <h2 className="text-[1.2em] font-bold leading-snug tracking-tight text-slate-900">
            Theory questions from this topic ({topic.theory.length})
          </h2>
          <div className="mt-4 space-y-3">
            {topic.theory.map((q) => {
              const open = openTheory === q.id;
              return (
                <div key={q.id} className="rounded-xl border border-slate-200 bg-white shadow-sm">
                  <button
                    type="button"
                    onClick={() => setOpenTheory(open ? null : q.id)}
                    className="flex w-full items-start gap-2.5 p-4 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug text-slate-900">{q.question}</span>
                      <span className="mt-1 flex flex-wrap items-center gap-1.5">
                        <Chip tone="blue">Paper {q.paper}</Chip>
                        <Chip>{q.marks} marks</Chip>
                        <Chip>{q.minutes} min</Chip>
                        <FrequencyChip frequency={q.frequency} />
                      </span>
                    </span>
                    <span aria-hidden className="text-slate-400">{open ? "▾" : "▸"}</span>
                  </button>
                  {open && (
                    <div className="border-t border-slate-100 px-3.5 pb-4">
                      {!showAnswers[q.id] ? (
                        <button
                          type="button"
                          onClick={() => setShowAnswers((s) => ({ ...s, [q.id]: true }))}
                          className="mt-3 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
                        >
                          Show the model answer
                        </button>
                      ) : (
                        <TheoryAnswer question={q} />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {topic.mcqs.length > 0 && (
        <button
          type="button"
          onClick={() => onPractise(topic.id)}
          className="mt-10 w-full rounded-xl bg-teal-900 px-4 py-3.5 text-center text-[15px] font-bold text-white shadow-sm hover:bg-teal-800"
        >
          Practise {topic.mcqs.length} questions from this topic
        </button>
      )}

      {topic.references.length > 0 && (
        <section className="mt-8 border-t border-slate-200 pt-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500">References</h2>
          <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-slate-600">
            {topic.references.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </section>
      )}

      <nav className="mt-6 flex gap-2 border-t border-slate-200 pt-4">
        {near.prev && (
          <button
            type="button"
            onClick={() => onOpenTopic(near.prev!.topic.id)}
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white p-3 text-left shadow-sm"
          >
            <span className="block text-[13px] font-semibold uppercase tracking-wide text-slate-500">Previous</span>
            <span className="mt-1 block truncate text-[15px] font-bold text-slate-900">{near.prev.topic.title}</span>
          </button>
        )}
        {near.next && (
          <button
            type="button"
            onClick={() => onOpenTopic(near.next!.topic.id)}
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white p-3 text-right shadow-sm"
          >
            <span className="block text-[13px] font-semibold uppercase tracking-wide text-slate-500">Next</span>
            <span className="mt-1 block truncate text-[15px] font-bold text-slate-900">{near.next.topic.title}</span>
          </button>
        )}
      </nav>
    </div>
  );
}
