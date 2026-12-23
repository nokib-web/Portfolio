import React from 'react';
import { IDENTITY } from '../../data/siteContent';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <main className="min-h-screen bg-[#FAF9F6] text-[#18181B] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full border border-[#E6E4DF] bg-white p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2457D6] mb-3">
              {IDENTITY.fullName}
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-3">
              Something went wrong displaying this view.
            </h1>
            <p className="text-[#60646C] text-sm sm:text-base leading-relaxed mb-6">
              You can return home, explore another section, or reload the page.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/"
                className="inline-flex items-center justify-center min-h-[44px] px-5 bg-[#18181B] text-white text-sm font-medium hover:bg-[#2457D6] transition-colors"
              >
                Return Home
              </a>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center min-h-[44px] px-5 border border-[#E6E4DF] text-[#18181B] text-sm font-medium hover:bg-[#FAF9F6] transition-colors"
              >
                Reload Page
              </button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
