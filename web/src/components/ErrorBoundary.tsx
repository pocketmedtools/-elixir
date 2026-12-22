import { Component, type ErrorInfo, type ReactNode } from "react";
import { resetLast } from "../lib/lastState";

type Props = {
  children: ReactNode;
  /** One tool only: the rest of the app keeps working around it. */
  onReset?: () => void;
};

type State = {
  hasError: boolean;
};

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Pocket-Med render error:", error, info);
  }

  render() {
    const { onReset } = this.props;
    if (this.state.hasError && onReset) {
      return (
        <div className="mx-auto max-w-md px-6 py-12 text-center">
          <h2 className="text-lg font-bold text-[var(--ink)]">This tool ran into a problem</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">Clear its entries and start again. Notes and saved calculations are not affected.</p>
          <button type="button" onClick={() => { onReset(); this.setState({ hasError: false }); }}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
            Clear and restart tool
          </button>
        </div>
      );
    }
    if (this.state.hasError) {
      return (
        <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center gap-4 px-6 text-center">
          <h1 className="text-xl font-bold text-[var(--ink)]">Something went wrong</h1>
          <p className="text-sm text-[var(--muted)]">
            Pocket-Med hit an unexpected error. Reload to continue — the entries last typed in the tools are cleared; notes and saved calculations are kept.
          </p>
          <button
            type="button"
            onClick={() => {
              // The remembered entry that crashed would crash every reopen too.
              resetLast();
              window.location.reload();
            }}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Reload app
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}
