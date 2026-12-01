import { Component } from 'react';
import { Home, RefreshCw, AlertTriangle } from 'lucide-react';
import NotFoundPage from '../ui/NotFoundPage';

export default class SectionBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected display error' };
  }

  handleRetry = () => {
    this.setState({ hasError: false, message: '' });
  };

  handleGoHome = () => {
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    if (this.props.fullPage) {
      return (
        <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center">
          <NotFoundPage
            code="ERR"
            title="Something Went Wrong"
            description={this.state.message}
            onGoHome={this.handleGoHome}
            onRetry={this.handleRetry}
          />
        </main>
      );
    }

    return (
      <section className="border-t border-[var(--border-line)] bg-[var(--bg-page)] px-4 sm:px-6 py-16">
        <div className="max-w-2xl mx-auto clean-card p-8 sm:p-10 text-center flex flex-col items-center">
          <div className="relative select-none mb-2">
            <span className="mask-fade-b liquid-numeral-fill font-['Space_Grotesk'] font-black text-6xl sm:text-7xl leading-none">
              ERR
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--text-main)] text-xs font-mono font-semibold mb-3">
            <AlertTriangle className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
            <span>{this.props.name || 'Section'} Paused</span>
          </div>

          <p className="text-sm text-[var(--text-muted)] max-w-md mb-6 leading-relaxed">
            {this.state.message}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleRetry}
              className="tactile-btn inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Section</span>
            </button>
            <button
              type="button"
              onClick={this.handleGoHome}
              className="tactile-btn inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[var(--bg-alt)] border border-[var(--border-line)] text-[var(--text-main)] text-xs font-semibold cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Go Home</span>
            </button>
          </div>
        </div>
      </section>
    );
  }
}
