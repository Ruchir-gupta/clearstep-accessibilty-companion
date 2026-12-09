/**
 * Honest On-Device Privacy Guarantee Banner
 */

import React from 'react';
import { ShieldCheck, Sparkles, Lock } from 'lucide-react';

interface PrivacyBannerProps {
  onOpenByokModal: () => void;
}

export const PrivacyBanner: React.FC<PrivacyBannerProps> = ({ onOpenByokModal }) => {
  return (
    <div
      role="region"
      aria-label="Privacy and Processing Status"
      className="w-full border-b border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 py-2.5 sm:px-6 transition-colors"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <span className="font-bold text-[var(--theme-text)]">
              100% On-Device Privacy Mode
            </span>
            <span className="hidden sm:inline text-[var(--theme-text-muted)] ml-2">
              — Your documents never leave this browser. Zero tracking, zero telemetry.
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-300 dark:border-emerald-800">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Local NLP Engine Active
          </span>

          <button
            onClick={onOpenByokModal}
            className="flex items-center gap-1.5 text-xs font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent)] transition-colors underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)]"
            aria-label="Open Optional AI Deep-Simplify with your own Gemini API key"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Optional AI Deep-Simplify (BYOK)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
