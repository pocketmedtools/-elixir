/**
 * App-wide timer/stopwatch state. Lives outside the Timer screen so a running
 * timer keeps going (and its alarm still rings) while another tool is open,
 * and is saved to the device so a reload or app update does not lose it.
 */
import {
  cdAdd, cdPause, cdReset, cdStart, cdTick, newCountdown, newStopwatch,
  swLap, swPause, swReset, swStart, type Countdown, type Stopwatch,
  newRunClock, runElapsed, runStart, runStop, segStart, segStop, type RunClock, type Segment,
} from "./timerMath";

export type TimerMode = "timer" | "stopwatch";

export interface TimerState {
  mode: TimerMode;
  cd: Countdown;
  sw: Stopwatch;
  /** True while the finished-timer alarm is sounding. */
  alarm: boolean;
  /** Running time of the countdown (for sub-timers). */
  run: RunClock;
  /** Sub-timers recorded during the countdown. */
  segs: Segment[];
}

const KEY = "POCKETMED_TIMER";

/** Damaged or half-written data starts a fresh timer instead of crashing the tool. */
function intact(s: TimerState | null): s is TimerState {
  return (
    !!s?.cd && ["idle", "running", "paused", "done"].includes(s.cd.status) &&
    Number.isFinite(s.cd.totalMs) && Number.isFinite(s.cd.remainingMs) &&
    !!s.sw && Array.isArray(s.sw.laps) && Number.isFinite(s.sw.baseMs)
  );
}

function load(): TimerState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as TimerState;
      if (intact(s)) return { ...s, alarm: false, run: s.run ?? newRunClock(), segs: Array.isArray(s.segs) ? s.segs : [] };
    }
  } catch {
    /* fall through to a fresh state */
  }
  return { mode: "timer", cd: newCountdown(5 * 60000), sw: newStopwatch(), alarm: false, run: newRunClock(), segs: [] };
}

let state: TimerState = load();
const listeners = new Set<() => void>();

function set(next: TimerState): void {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage blocked: still works for this session */
  }
  listeners.forEach((l) => l());
  syncTicker();
}

export const getTimer = (): TimerState => state;

export function subscribeTimer(l: () => void): () => void {
  listeners.add(l);
  return () => listeners.delete(l);
}

// ---------- alarm ----------
let audio: AudioContext | null = null;
let beepLoop: number | null = null;
let alarmStop: number | null = null;

/** Create/resume audio inside a tap so the alarm is allowed to sound later. */
function unlockAudio(): void {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    audio ??= new AC();
    if (audio.state === "suspended") audio.resume().catch(() => {});
  } catch {
    audio = null;
  }
}

function beep(): void {
  if (!audio) return;
  const t0 = audio.currentTime;
  for (let i = 0; i < 3; i++) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    const t = t0 + i * 0.22;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + 0.18);
  }
}

function startAlarm(): void {
  stopAlarmSound();
  beep();
  navigator.vibrate?.([400, 200, 400, 200, 400]);
  beepLoop = window.setInterval(() => {
    beep();
    navigator.vibrate?.([400, 200, 400]);
  }, 1500);
  // Ring for one minute at most, then stay silent with the banner showing.
  alarmStop = window.setTimeout(stopAlarmSound, 60000);
}

function stopAlarmSound(): void {
  if (beepLoop != null) window.clearInterval(beepLoop);
  if (alarmStop != null) window.clearTimeout(alarmStop);
  beepLoop = alarmStop = null;
  navigator.vibrate?.(0);
}

// ---------- ticker: notices the end of a running countdown on any screen ----------
let ticker: number | null = null;

/** Countdown just finished: stop its running clock at the exact end and close any open sub-timer. */
function finished(prev: Countdown, next: Countdown, alarm: boolean): TimerState {
  const endAt = prev.endAt ?? Date.now();
  const run = runStop(state.run, endAt);
  return { ...state, cd: next, alarm, run, segs: segStop(state.segs, runElapsed(run, endAt)) };
}

function check(): void {
  const next = cdTick(state.cd, Date.now());
  if (next !== state.cd) {
    set(finished(state.cd, next, true));
    startAlarm();
  }
}

function syncTicker(): void {
  const need = state.cd.status === "running";
  if (need && ticker == null) ticker = window.setInterval(check, 250);
  if (!need && ticker != null) {
    window.clearInterval(ticker);
    ticker = null;
  }
}

if (typeof window !== "undefined") {
  syncTicker();
  // A timer that ended while the app was closed: show it as finished, quietly.
  const ended = cdTick(state.cd, Date.now());
  if (ended !== state.cd) set(finished(state.cd, ended, false));
  // After a reopen the phone blocks sound until a tap: use the first tap while
  // a timer runs, so its alarm can still ring.
  document.addEventListener("pointerdown", () => {
    if (state.cd.status === "running" && audio?.state !== "running") unlockAudio();
  }, true);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") check();
  });
}

// ---------- actions ----------
export const timerActions = {
  setMode(mode: TimerMode) {
    set({ ...state, mode });
  },
  setLength(totalMs: number) {
    if (state.cd.status === "running") return;
    set({ ...state, cd: newCountdown(totalMs), alarm: false, run: newRunClock(), segs: [] });
  },
  start() {
    unlockAudio();
    const now = Date.now();
    const cd = cdStart(state.cd, now);
    set({ ...state, cd, run: cd.status === "running" ? runStart(state.run, now) : state.run });
  },
  pause() {
    const now = Date.now();
    set({ ...state, cd: cdPause(state.cd, now), run: runStop(state.run, now) });
  },
  reset() {
    stopAlarmSound();
    set({ ...state, cd: cdReset(state.cd), alarm: false, run: newRunClock(), segs: [] });
  },
  addMinute() {
    unlockAudio();
    stopAlarmSound();
    const now = Date.now();
    const cd = cdAdd(state.cd, 60000, now);
    set({ ...state, cd, alarm: false, run: cd.status === "running" ? runStart(state.run, now) : state.run });
  },
  /** Start a sub-timer at the countdown's current running time. */
  subStart() {
    if (state.cd.status !== "running" && state.cd.status !== "paused") return;
    set({ ...state, segs: segStart(state.segs, runElapsed(state.run, Date.now())) });
  },
  subStop() {
    set({ ...state, segs: segStop(state.segs, runElapsed(state.run, Date.now())) });
  },
  subClear() {
    set({ ...state, segs: state.segs.filter((x) => x.end == null) });
  },
  dismissAlarm() {
    stopAlarmSound();
    set({ ...state, alarm: false });
  },
  swStart() {
    set({ ...state, sw: swStart(state.sw, Date.now()) });
  },
  swPause() {
    set({ ...state, sw: swPause(state.sw, Date.now()) });
  },
  swLap() {
    set({ ...state, sw: swLap(state.sw, Date.now()) });
  },
  swReset() {
    set({ ...state, sw: swReset() });
  },
};
