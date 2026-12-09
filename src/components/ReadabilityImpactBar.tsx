/**
 * Readability Impact Bar
 * Displays real Flesch-Kincaid mathematical grade reduction, reading time saved,
 * and count of detected high-stakes jargon terms.
 */

import React from 'react';
import { ReadabilityMetrics } from '../utils/readability';
import { ArrowRight, Clock, Sparkles, BookOpenCheck, TrendingDown } from 'lucide-react';

interface ReadabilityImpactBarProps {
  originalMetrics: ReadabilityMetrics;
  simplifiedMetrics: ReadabilityMetrics;
  jargonCount: number;
}

export const ReadabilityImpactBar: React.FC<ReadabilityImpactBarProps> = ({
  originalMetrics,
  simplifiedMetrics,
  jargonCount,
}) => {
  return (
    <section
      aria-label="Readability Impact & Cognitive Metrics"
      className="border-b border-[var(--theme-border)] bg-[var(--theme-surface-subtle)] px-4 py-3 sm:px-8 transition-colors"
    >
      <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
        {/* Metric 1: Real Flesch-Kincaid Grade Level Reduction */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-accent)] shrink-0">
            <TrendingDown className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)]">
              Flesch-Kincaid Grade Level
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-sm font-bold text-red-600 dark:text-red-400 tabular-nums">
                Grade {originalMetrics.gradeLevel.toFixed(1)}
              </span>
              <ArrowRight className="h-4 w-4 text-[var(--theme-text-muted)]" aria-hidden="true" />
              <span className="text-base sm:text-lg font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
                Grade {simplifiedMetrics.gradeLevel.toFixed(1)} Plain English
              </span>
            </div>
          </div>
        </div>

        {/* Metric 2: Reading Time Saved */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--theme-surface)] border border-[var(--theme-border)] text-amber-600 dark:text-amber-400 shrink-0">
            <Clock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)]">
              Cognitive Time Saved
            </div>
            {(() => {
              const exactSaved = Math.max(0.1, +(originalMetrics.estimatedMinutesOriginal - simplifiedMetrics.estimatedMinutesSimplified).toFixed(1));
              return (
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-base sm:text-lg font-extrabold text-[var(--theme-text)] tabular-nums">
                    ~{exactSaved.toFixed(1)} mins
                  </span>
                  <span className="text-xs text-[var(--theme-text-muted)]">
                    (from {originalMetrics.estimatedMinutesOriginal.toFixed(1)}m down to {simplifiedMetrics.estimatedMinutesSimplified.toFixed(1)}m)
                  </span>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Metric 3: Jargon Terms Decoded */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-accent)] shrink-0">
            <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)]">
              Jargon Terms Decoded
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-base sm:text-lg font-extrabold text-[var(--theme-text)] tabular-nums">
                {jargonCount} terms
              </span>
              <span className="text-xs text-[var(--theme-text-muted)]">
                translated into plain words
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
