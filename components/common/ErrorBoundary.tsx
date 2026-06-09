'use client';

import { Component, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  fallback?: ReactNode;
};

type State = {
  hasError: boolean;
};

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Monitoring hook placeholder
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught an error');
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="glass rounded-2xl border border-slate-200/50 dark:border-slate-700/30 p-6 text-sm text-slate-600 dark:text-slate-400">
            Something went wrong while rendering this section.
          </div>
        )
      );
    }

    return this.props.children;
  }
}

