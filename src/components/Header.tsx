/**
 * Top Navigation Bar adhering to the Frontend Design Top Bar Contract:
 * [Brand title, one line] — [4-5 nav links, 1-2 word labels, single-line] — [1 primary action]
 */

import React from 'react';
import { Sliders, CheckCircle2, BookOpen, ToggleRight, ShieldAlert } from 'lucide-react';

interface HeaderProps {
  activeTab: 'breakdown' | 'decoder' | 'switch';
  setActiveTab: (tab: 'breakdown' | 'decoder' | 'switch') => void;
  onToggleA11yDock: () => void;
  onOpenAuditModal: () => void;
  isDockOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onToggleA11yDock,
  onOpenAuditModal,
  isDockOpen,
}) => {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-4 md:gap-8 border-b border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 py-3 md:px-8 transition-colors">
      {/* Zone 1: Brand wordmark (single text element, no nested pills or taglines) */}
      <a
        href="#main-content"
        className="text-xl md:text-2xl font-bold tracking-tight text-[var(--theme-text)] whitespace-nowrap shrink-0 focus-visible:outline-none"
        aria-label="ClearStep Home - Private Cognitive Autonomy Companion"
      >
        ClearStep
      </a>

      {/* Zone 2: Clean single-line text navigation links / tab triggers */}
      <nav
        aria-label="Main Workspace Views"
        className="flex items-center gap-1 sm:gap-3 text-xs sm:text-sm font-semibold overflow-x-auto py-1 min-w-0 flex-1 scrollbar-none"
      >
        <button
          onClick={() => setActiveTab('breakdown')}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'breakdown'
              ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] font-bold'
              : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-subtle)]'
          }`}
          aria-current={activeTab === 'breakdown' ? 'page' : undefined}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Action Breakdown</span>
        </button>

        <button
          onClick={() => setActiveTab('decoder')}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'decoder'
              ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] font-bold'
              : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-subtle)]'
          }`}
          aria-current={activeTab === 'decoder' ? 'page' : undefined}
        >
          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Jargon Decoder</span>
        </button>

        <button
          onClick={() => setActiveTab('switch')}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'switch'
              ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] font-bold'
              : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-subtle)]'
          }`}
          aria-current={activeTab === 'switch' ? 'page' : undefined}
        >
          <ToggleRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Switch Mode</span>
        </button>

        <button
          onClick={onOpenAuditModal}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-subtle)] transition-colors whitespace-nowrap shrink-0 min-w-fit"
          aria-label="Open WCAG 2.2 AAA Real-Time Contrast & Accessibility Audit"
        >
          <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">WCAG Audit</span>
        </button>
      </nav>

      {/* Zone 3: 1 primary action button */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={onToggleA11yDock}
          className={`flex items-center gap-2 px-3.5 py-2 text-xs md:text-sm font-bold rounded-lg border-2 transition-all whitespace-nowrap shrink-0 ${
            isDockOpen
              ? 'bg-[var(--theme-accent)] text-white border-[var(--theme-accent)]'
              : 'bg-[var(--theme-surface-subtle)] text-[var(--theme-text)] border-[var(--theme-border)] hover:border-[var(--theme-accent)]'
          }`}
          aria-expanded={isDockOpen}
          aria-controls="accessibility-dock"
          aria-label={isDockOpen ? 'Close Reading Comfort Controls' : 'Open Reading Comfort Controls (Alt+C)'}
        >
          <Sliders className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Reading Comfort</span>
        </button>
      </div>
    </header>
  );
};
