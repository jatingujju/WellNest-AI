import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unexpected app error', error, info.componentStack);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-warm px-6 text-center">
          <h1 className="font-display text-2xl font-semibold text-navy-800">Something went wrong</h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-600">
            WellNest AI hit an unexpected error and could not display this page. Please reload the
            preview. If the problem keeps happening, let us know what you were doing when it
            occurred.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-navy-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
          >
            Reload WellNest AI
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
