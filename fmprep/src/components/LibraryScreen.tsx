/**
 * The library: every subject, grouped the way the papers group them, with the
 * amount of material and how much of it has been opened.
 *
 * Subjects that have not been downloaded yet still list here — they carry
 * their description and papers from the static index, and fill in their topic
 * counts once their chunk arrives.
 */
import { useSyncExternalStore } from "react";
import { SUBJECT_GROUPS, contentVersion, getSubject, subscribeContent } from "../content/index";
import { getState, getVersion, subscribe } from "../lib/store";
import { BackBar, Chip } from "./ui";

export default function LibraryScreen({
  onBack,
  onOpenSubject,
  onOpenTool,
}: {
  onBack: () => void;
  onOpenSubject: (id: string) => void;
  onOpenTool?: () => void;
}) {
  useSyncExternalStore(subscribe, getVersion);
  useSyncExternalStore(subscribeContent, contentVersion);
  const read = getState().topics;

  return (
    <div className="mx-auto max-w-4xl px-3 py-6 md:px-6">
      <BackBar onBack={onBack} label="Study" />
      <h1 className="mt-6 text-[26px] font-bold leading-[1.25] tracking-tight text-slate-900">Subject library</h1>

      {SUBJECT_GROUPS.map((group) => (
        <section key={group.heading} className="mt-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500">{group.heading}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {group.subjects.map((meta) => {
              const subject = getSubject(meta.id);
              const opened = subject ? subject.topics.filter((t) => read[t.id]).length : 0;
              const total = subject?.topics.length ?? 0;
              const pct = total ? Math.round((opened / total) * 100) : 0;
              return (
                <button
                  key={meta.id}
                  type="button"
                  onClick={() => onOpenSubject(meta.id)}
                  className="rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:shadow"
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[17px] font-bold text-slate-900">{subject?.title ?? meta.title}</span>
                    <Chip tone="blue">Paper {meta.papers.join(", ")}</Chip>
                  </span>
                  <span className="mt-1.5 block text-[13.5px] leading-[1.55] text-slate-600">{meta.blurb}</span>
                  {subject ? (
                    <>
                      <span className="mt-2 block h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <span className="block h-full rounded-full bg-emerald-500" style={{ width: `${pct}%` }} />
                      </span>
                      <span className="mt-1.5 block text-[13px] text-slate-500">
                        {opened} of {total} topics opened
                      </span>
                    </>
                  ) : (
                    <span className="mt-2 block text-[13px] text-slate-400">Opens on first tap</span>
                  )}
                </button>
              );
            })}
            {group.heading === "Medicine and allied" && onOpenTool && (
              <button
                type="button"
                onClick={onOpenTool}
                className="rounded-xl border-2 border-emerald-700 bg-white p-4 text-left shadow-sm transition hover:shadow"
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-[17px] font-bold text-slate-900">eGFR calculator</span>
                  <Chip tone="teal">Tool</Chip>
                </span>
                <span className="mt-1.5 block text-[13.5px] leading-[1.55] text-slate-600">
                  CKD-EPI 2021 (KDIGO 2024 standard), cystatin C, Cockcroft-Gault, children, KDIGO stage and risk.
                </span>
              </button>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
