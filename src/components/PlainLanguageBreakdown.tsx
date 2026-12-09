/**
 * Module A: Plain-Language Action Breakdown (Tab 1)
 * 4 High-Clarity Structured Cards:
 * 1. "In Plain Words" (short, concrete, 1-idea-per-line summary with Bionic eye-tracking option)
 * 2. "Deadlines & Key Numbers" (dates, amounts, dosages with distinct visual icons + text labels)
 * 3. "Step-by-Step Action Checklist" (interactive checkboxes saved in localStorage with live progress bar)
 * 4. "Watch Out — Red Flags" (alert box with warning icon, thick high-contrast border, risks & penalties)
 */

import React from 'react';
import { SimplifiedResult, ActionStep } from '../utils/simplifier';
import { parseBionicWord } from '../utils/bionic';
import { useAccessibility } from '../context/AccessibilityContext';
import {
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  PhoneCall,
  Clock,
  Sparkles,
  FileText,
  RotateCcw,
  CheckSquare,
  Square,
  Printer,
  Copy,
  Check,
} from 'lucide-react';

interface PlainLanguageBreakdownProps {
  simplified: SimplifiedResult;
  onToggleChecklistStep: (stepId: string) => void;
  onResetChecklist: () => void;
  onPrintSheet: () => void;
  currentSpeakingIndex: number;
  category?: string;
}

export const PlainLanguageBreakdown: React.FC<PlainLanguageBreakdownProps> = ({
  simplified,
  onToggleChecklistStep,
  onResetChecklist,
  onPrintSheet,
  currentSpeakingIndex,
  category,
}) => {
  const { settings, announceToScreenReader } = useAccessibility();
  const [copiedSummary, setCopiedSummary] = React.useState<boolean>(false);

  const totalSteps = simplified.actionChecklist.length;
  const completedSteps = simplified.actionChecklist.filter((s) => s.isCompleted).length;
  const progressPercent = Math.round((completedSteps / Math.max(1, totalSteps)) * 100);

  const docCat = category || simplified.documentCategory;

  const redFlagsSubtitle = (() => {
    switch (docCat) {
      case 'medical':
        return 'Critical medication interactions and emergency symptoms';
      case 'financial':
      case 'civic':
        return 'Urgent utility shutoff risks, penalty fees, and deadline expirations';
      case 'legal':
        return 'Automatic penalty rent increases and security deposit forfeiture traps';
      case 'education':
        return 'Mandatory accommodation filing deadlines and instructor non-compliance';
      default:
        return 'High-priority risks, critical deadlines, and rule penalties';
    }
  })();

  const redFlagsFooter = (() => {
    switch (docCat) {
      case 'medical':
        return 'Ignoring these medication red flags can lead to acute bleeding or emergency hospitalization.';
      case 'financial':
      case 'civic':
        return 'Missing these deadlines will cause electric power shutoff and permanent forfeiture of subsidy discounts.';
      case 'legal':
        return 'Missing the written notice window triggers automatic penalty rent and total loss of your deposit.';
      case 'education':
        return 'Submitting faculty forms late can forfeit testing room reservations and extra exam time rights.';
      default:
        return 'Failure to observe these red flags can lead to loss of rights or financial penalties.';
    }
  })();

  const handleCopySummary = async () => {
    const lines: string[] = [];
    lines.push('=== CLEARSTEP PLAIN-LANGUAGE SUMMARY ===\n');

    lines.push('1. IN PLAIN WORDS:');
    simplified.plainWordsSummary.forEach((point, i) => {
      lines.push(`${i + 1}. ${point}`);
    });
    lines.push('');

    if (simplified.extractedEntities.deadlines.length > 0 || simplified.extractedEntities.amounts.length > 0) {
      lines.push('2. DEADLINES & KEY NUMBERS:');
      simplified.extractedEntities.deadlines.forEach(dl => {
        lines.push(`• Due Date: ${dl.label} — ${dl.context}`);
      });
      simplified.extractedEntities.amounts.forEach(am => {
        lines.push(`• Amount: ${am.value} (${am.context})`);
      });
      simplified.extractedEntities.contacts.forEach(ct => {
        lines.push(`• Contact: ${ct.contact}`);
      });
      lines.push('');
    }

    if (simplified.actionChecklist.length > 0) {
      lines.push('3. ACTION CHECKLIST:');
      simplified.actionChecklist.forEach(step => {
        lines.push(`[${step.isCompleted ? 'X' : ' '}] Step ${step.stepNumber}: ${step.text}${step.detail ? ` (${step.detail})` : ''}`);
      });
      lines.push('');
    }

    if (simplified.redFlags.length > 0) {
      lines.push('4. WATCH OUT — RED FLAGS & RISKS:');
      simplified.redFlags.forEach(flag => {
        lines.push(`⚠️ ${flag.title}: "${flag.warningText}" — Action Advice: ${flag.actionAdvice}`);
      });
      lines.push('');
    }

    const fullText = lines.join('\n');
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedSummary(true);
      announceToScreenReader('Plain-language summary copied to clipboard');
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = fullText;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedSummary(true);
      announceToScreenReader('Plain-language summary copied to clipboard');
      setTimeout(() => setCopiedSummary(false), 2000);
    }
  };

  // Helper to render text with Bionic anchors if enabled
  const renderTextWithBionic = (text: string) => {
    if (!settings.bionicReading) {
      return <span>{text}</span>;
    }

    const words = text.split(/(\s+)/);
    return (
      <span>
        {words.map((chunk, idx) => {
          if (!chunk.trim()) return <span key={idx}>{chunk}</span>;
          const parsed = parseBionicWord(chunk);
          return (
            <span key={idx}>
              {parsed.prefixPunct}
              <strong className="bionic-anchor">{parsed.anchor}</strong>
              <span>{parsed.tail}</span>
              {parsed.suffixPunct}
            </span>
          );
        })}
      </span>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top action row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--theme-text)]">
            Plain-Language Action Plan
          </h2>
          <p className="text-xs sm:text-sm text-[var(--theme-text-muted)]">
            Every critical duty, deadline, and warning extracted into plain, everyday steps.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopySummary}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-accent)] text-xs sm:text-sm font-bold text-[var(--theme-text)] shadow-sm transition-all cursor-pointer"
            aria-label="Copy plain-language summary to clipboard"
          >
            {copiedSummary ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span className="text-emerald-700 dark:text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[var(--theme-accent)]" aria-hidden="true" />
                <span>Copy Summary</span>
              </>
            )}
          </button>

          <button
            onClick={onPrintSheet}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-accent)] text-xs sm:text-sm font-bold text-[var(--theme-text)] shadow-sm transition-all cursor-pointer"
            aria-label="Print or Save High-Contrast Action Sheet"
          >
            <Printer className="h-4 w-4 text-[var(--theme-accent)]" aria-hidden="true" />
            <span>Print / Save Action Sheet</span>
          </button>
        </div>
      </div>

      {/* Grid of the 4 Structured Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: "In Plain Words" Summary */}
        <section
          aria-labelledby="card-plain-words-title"
          className="p-5 sm:p-6 rounded-2xl border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[var(--theme-border)]">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 id="card-plain-words-title" className="text-base font-extrabold text-[var(--theme-text)]">
                  1. In Plain Words
                </h3>
                <span className="text-xs text-[var(--theme-text-muted)]">
                  Clear, 1-idea-per-line translation of what this document means
                </span>
              </div>
            </div>

            <ul className="space-y-3" role="list">
              {simplified.plainWordsSummary.map((point, idx) => {
                const isCurrentlySpoken = currentSpeakingIndex === idx;
                return (
                  <li
                    key={idx}
                    className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all ${
                      isCurrentlySpoken
                        ? 'border-[var(--theme-accent)] bg-sky-50 dark:bg-sky-950/50 shadow-sm ring-2 ring-[var(--theme-accent)]'
                        : 'border-transparent hover:border-[var(--theme-border)]'
                    }`}
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--theme-surface-subtle)] border border-[var(--theme-border)] text-xs font-bold shrink-0 text-[var(--theme-text)]">
                      {idx + 1}
                    </span>
                    <div
                      className="text-sm leading-relaxed text-[var(--theme-text)]"
                      style={{
                        fontSize: `var(--user-font-size, 17px)`,
                        lineHeight: `var(--user-line-height, 1.7)`,
                        letterSpacing: `var(--user-letter-spacing, 0.5px)`,
                        wordSpacing: `var(--user-word-spacing, 1px)`,
                      }}
                    >
                      {renderTextWithBionic(point)}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-5 pt-3 border-t border-[var(--theme-border)] text-xs text-[var(--theme-text-muted)] flex items-center justify-between">
            <span>Simplified for cognitive ease</span>
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">Zero jargon</span>
          </div>
        </section>

        {/* Card 2: "Deadlines & Key Numbers" */}
        <section
          aria-labelledby="card-deadlines-title"
          className="p-5 sm:p-6 rounded-2xl border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[var(--theme-border)]">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 id="card-deadlines-title" className="text-base font-extrabold text-[var(--theme-text)]">
                  2. Deadlines & Key Numbers
                </h3>
                <span className="text-xs text-[var(--theme-text-muted)]">
                  High-stakes dates, monetary fees, and direct contact lifelines
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {/* Deadlines */}
              {simplified.extractedEntities.deadlines.length > 0 && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)] block mb-1.5">
                    Critical Due Dates
                  </span>
                  <div className="space-y-2">
                    {simplified.extractedEntities.deadlines.map((dl, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40"
                      >
                        <Clock className="h-4 w-4 text-amber-700 dark:text-amber-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <span className="text-sm font-bold text-amber-900 dark:text-amber-200">
                            {dl.label}
                          </span>
                          <p className="text-xs text-amber-800 dark:text-amber-300 mt-0.5">
                            {dl.context}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Monetary Amounts */}
              {simplified.extractedEntities.amounts.length > 0 && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)] block mb-1.5">
                    Financial Amounts & Fees
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {simplified.extractedEntities.amounts.map((am, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-subtle)] flex items-start gap-2"
                      >
                        <DollarSign className="h-4 w-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <span className="text-sm font-extrabold text-[var(--theme-text)] tabular-nums">
                            {am.value}
                          </span>
                          <p className="text-xs text-[var(--theme-text-muted)] line-clamp-1 mt-0.5">
                            {am.context}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contacts & Reference Numbers */}
              {simplified.extractedEntities.contacts.length > 0 && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)] block mb-1.5">
                    Contact & Reference Identifiers
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {simplified.extractedEntities.contacts.map((ct, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface)] text-xs font-bold text-[var(--theme-text)]"
                      >
                        <PhoneCall className="h-3.5 w-3.5 text-[var(--theme-accent)]" aria-hidden="true" />
                        <span>{ct.contact}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[var(--theme-border)] text-xs text-[var(--theme-text-muted)]">
            Highlighting verified figures to prevent accidental missed penalties.
          </div>
        </section>

        {/* Card 3: "Step-by-Step Action Checklist" */}
        <section
          aria-labelledby="card-checklist-title"
          className="p-5 sm:p-6 rounded-2xl border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2.5 mb-4 pb-3 border-b border-[var(--theme-border)]">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 id="card-checklist-title" className="text-base font-extrabold text-[var(--theme-text)]">
                    3. Action Checklist
                  </h3>
                  <span className="text-xs text-[var(--theme-text-muted)]">
                    Track your concrete steps one by one
                  </span>
                </div>
              </div>

              <button
                onClick={onResetChecklist}
                className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded border border-[var(--theme-border)] text-[var(--theme-text-muted)] hover:bg-[var(--theme-surface-subtle)]"
                title="Reset all checkboxes"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {/* Live Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--theme-text-muted)] mb-1.5">
                <span>Completion Status</span>
                <span className="tabular-nums font-mono text-[var(--theme-text)]">
                  {completedSteps} of {totalSteps} completed ({progressPercent}%)
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Action Checklist Completion Progress"
                className="w-full h-3 rounded-full bg-[var(--theme-surface-subtle)] border border-[var(--theme-border)] overflow-hidden"
              >
                <div
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Interactive Checkbox Items */}
            <div className="space-y-2.5">
              {simplified.actionChecklist.map((step) => {
                return (
                  <button
                    key={step.id}
                    onClick={() => onToggleChecklistStep(step.id)}
                    className={`w-full flex items-start gap-3 p-3 rounded-xl border-2 text-left transition-all ${
                      step.isCompleted
                        ? 'border-emerald-500/60 bg-emerald-50/50 dark:bg-emerald-950/30 line-through text-[var(--theme-text-muted)]'
                        : 'border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-accent)] text-[var(--theme-text)]'
                    }`}
                    aria-checked={step.isCompleted}
                    role="checkbox"
                  >
                    <div className="mt-0.5 shrink-0">
                      {step.isCompleted ? (
                        <CheckSquare className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Square className="h-5 w-5 text-[var(--theme-text-muted)]" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-bold">
                        {step.text}
                      </div>
                      {step.detail && !step.isCompleted && (
                        <p className="text-xs text-[var(--theme-text-muted)] mt-1 opacity-90">
                          {step.detail}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[var(--theme-border)] text-xs text-[var(--theme-text-muted)]">
            Progress is automatically saved on this device.
          </div>
        </section>

        {/* Card 4: "Watch Out — Red Flags" */}
        <section
          aria-labelledby="card-red-flags-title"
          className="p-5 sm:p-6 rounded-2xl border-2 border-red-300 dark:border-red-900 bg-red-50/60 dark:bg-red-950/30 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-red-200 dark:border-red-900/60">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-600 text-white shadow-sm">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 id="card-red-flags-title" className="text-base font-extrabold text-red-950 dark:text-red-200">
                  4. Watch Out — Red Flags & Risks
                </h3>
                <span className="text-xs text-red-900/80 dark:text-red-300/80">
                  {redFlagsSubtitle}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {simplified.redFlags.map((flag, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border-2 border-red-300 dark:border-red-800 bg-white/90 dark:bg-black/50 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-wide">
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{flag.title}</span>
                  </div>
                  <p className="text-sm font-semibold text-red-950 dark:text-red-100">
                    "{flag.warningText}"
                  </p>
                  <div className="pt-1.5 border-t border-red-100 dark:border-red-900/40 text-xs font-medium text-red-900 dark:text-red-300">
                    <strong>Action Advice:</strong> {flag.actionAdvice}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-red-200 dark:border-red-900/60 text-xs text-red-900 dark:text-red-300 font-semibold">
            {redFlagsFooter}
          </div>
        </section>
      </div>
    </div>
  );
};
