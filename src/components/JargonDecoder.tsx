/**
 * Module B: Interactive Jargon Decoder & Guided Reader (Tab 2)
 * Renders the document with detected jargon words marked with accessible dotted buttons.
 * Accessible detail drawer with everyday meaning, example, and "Speak Definition".
 * Side-by-Side "Original vs Plain View" toggle.
 */

import React, { useState } from 'react';
import { JARGON_DICTIONARY, JargonEntry, lookupJargonEntry } from '../utils/jargonDictionary';
import { SimplifiedResult } from '../utils/simplifier';
import { parseBionicWord } from '../utils/bionic';
import { useAccessibility } from '../context/AccessibilityContext';
import {
  Volume2,
  X,
  BookOpen,
  Columns,
  Sparkles,
  HelpCircle,
  ArrowRight,
  ShieldAlert,
  Lightbulb,
} from 'lucide-react';

interface JargonDecoderProps {
  simplified: SimplifiedResult;
  category?: string;
}

export const JargonDecoder: React.FC<JargonDecoderProps> = ({ simplified, category }) => {
  const { settings } = useAccessibility();
  const [selectedTerm, setSelectedTerm] = useState<JargonEntry | null>(
    simplified.jargonDetected.length > 0 ? simplified.jargonDetected[0] : null
  );
  const [showSideBySide, setShowSideBySide] = useState<boolean>(false);
  const [isSpeakingDef, setIsSpeakingDef] = useState<boolean>(false);

  const getCategoryHeader = (cat?: string) => {
    switch (cat) {
      case 'medical':
        return 'ORIGINAL MEDICAL DOCUMENT';
      case 'financial':
      case 'civic':
        return 'ORIGINAL CIVIC / UTILITY NOTICE';
      case 'legal':
        return 'ORIGINAL HOUSING LEASE';
      case 'education':
        return 'ORIGINAL ACADEMIC IEP';
      default:
        return 'ORIGINAL DOCUMENT';
    }
  };

  const speakDefinition = (entry: JargonEntry) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const textToSpeak = `${entry.term}. In plain words, it means: ${entry.plainMeaning}. For example: ${entry.realExample}.`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 1.0;

    utterance.onstart = () => setIsSpeakingDef(true);
    utterance.onend = () => setIsSpeakingDef(false);
    utterance.onerror = () => setIsSpeakingDef(false);

    window.speechSynthesis.speak(utterance);
  };

  // Helper to render interactive paragraph with jargon buttons
  const renderInteractiveText = (text: string) => {
    // Tokenize preserving spaces
    const tokens = text.split(/(\s+)/);

    return (
      <span>
        {tokens.map((token, i) => {
          if (!token.trim()) {
            return <span key={i}>{token}</span>;
          }

          // Match jargon word including plural/inflected forms
          const entry = lookupJargonEntry(token);

          if (entry) {
            const isSelected = selectedTerm?.term === entry.term;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedTerm(entry)}
                className={`jargon-term-btn inline-block mx-0.5 px-1 py-0.5 rounded cursor-pointer ${
                  isSelected
                    ? 'bg-amber-200 dark:bg-amber-900/60 ring-2 ring-[var(--theme-accent)] font-bold'
                    : ''
                }`}
                aria-label={`Decode jargon term: ${entry.term}. Meaning: ${entry.plainMeaning}`}
                aria-expanded={isSelected}
              >
                {token}
              </button>
            );
          }

          // Non-jargon word with optional bionic anchor
          if (settings.bionicReading) {
            const parsed = parseBionicWord(token);
            return (
              <span key={i}>
                {parsed.prefixPunct}
                <strong className="bionic-anchor">{parsed.anchor}</strong>
                <span>{parsed.tail}</span>
                {parsed.suffixPunct}
              </span>
            );
          }

          return <span key={i}>{token}</span>;
        })}
      </span>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Control bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border-2 border-[var(--theme-border)] bg-[var(--theme-surface)]">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--theme-text)]">
            Guided Reader & Jargon Decoder
          </h2>
          <p className="text-xs sm:text-sm text-[var(--theme-text-muted)]">
            Click or focus on any underlined jargon word to reveal its plain-English meaning and real-life example.
          </p>
        </div>

        {/* View toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSideBySide(!showSideBySide)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all ${
              showSideBySide
                ? 'border-[var(--theme-accent)] bg-[var(--theme-accent)] text-white'
                : 'border-[var(--theme-border)] bg-[var(--theme-surface-subtle)] text-[var(--theme-text)] hover:border-[var(--theme-accent)]'
            }`}
            aria-pressed={showSideBySide}
          >
            <Columns className="h-4 w-4" aria-hidden="true" />
            <span>{showSideBySide ? 'Single View' : 'Compare Original vs Plain'}</span>
          </button>
        </div>
      </div>

      {/* Main view layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Document Reader Area */}
        <div className={`${selectedTerm ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4`}>
          {showSideBySide ? (
            /* Side by Side Split */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Original Jargon View */}
              <div className="p-5 rounded-2xl border-2 border-red-300 dark:border-red-900 bg-[var(--theme-surface)] shadow-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-400 mb-3 pb-2 border-b border-[var(--theme-border)]">
                  {getCategoryHeader(category || simplified.documentCategory)}
                </div>
                <div
                  className="space-y-4 text-sm text-[var(--theme-text)]"
                  style={{
                    fontSize: `var(--user-font-size, 17px)`,
                    lineHeight: `var(--user-line-height, 1.7)`,
                  }}
                >
                  {simplified.sideBySideParagraphs.map((para, i) => (
                    <p key={i}>{renderInteractiveText(para.original)}</p>
                  ))}
                </div>
              </div>

              {/* Plain Language View */}
              <div className="p-5 rounded-2xl border-2 border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20 shadow-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-3 pb-2 border-b border-[var(--theme-border)]">
                  ClearStep Plain English Translation
                </div>
                <div
                  className="space-y-4 text-sm text-[var(--theme-text)]"
                  style={{
                    fontSize: `var(--user-font-size, 17px)`,
                    lineHeight: `var(--user-line-height, 1.7)`,
                  }}
                >
                  {simplified.sideBySideParagraphs.map((para, i) => (
                    <p key={i} className="font-medium">{para.plain}</p>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Standard Single Interactive Reader */
            <div className="p-6 rounded-2xl border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] shadow-sm">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--theme-border)]">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)]">
                  Interactive Guided Reader — {simplified.jargonDetected.length} Terms Identified
                </span>
                <span className="text-xs text-[var(--theme-text-muted)]">
                  Wavy underline = Decodable term
                </span>
              </div>

              <div
                className="space-y-4 text-sm leading-relaxed text-[var(--theme-text)]"
                style={{
                  fontSize: `var(--user-font-size, 18px)`,
                  lineHeight: `var(--user-line-height, 1.75)`,
                  letterSpacing: `var(--user-letter-spacing, 0.5px)`,
                  wordSpacing: `var(--user-word-spacing, 1px)`,
                }}
              >
                {simplified.originalText.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {renderInteractiveText(paragraph)}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* List of all detected jargon terms for fast keyboard hopping */}
          <div className="p-4 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-subtle)]">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)] block mb-2">
              Fast Jump to Jargon Term:
            </span>
            <div className="flex flex-wrap gap-2">
              {simplified.jargonDetected.map((term) => (
                <button
                  key={term.term}
                  onClick={() => setSelectedTerm(term)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    selectedTerm?.term === term.term
                      ? 'bg-[var(--theme-accent)] text-white border-[var(--theme-accent)] shadow-sm'
                      : 'border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] hover:border-[var(--theme-accent)]'
                  }`}
                >
                  {term.term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Jargon Detail Card / Inspector (Col 8 to 12) */}
        {selectedTerm && (
          <aside
            aria-label={`Definition for ${selectedTerm.term}`}
            className="lg:col-span-5 p-6 rounded-2xl border-2 border-[var(--theme-accent)] bg-[var(--theme-surface)] shadow-md flex flex-col justify-between space-y-5"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[var(--theme-border)]">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-[var(--theme-accent)]" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
                    Jargon Decoder
                  </span>
                </div>
                <span className="text-xs font-mono font-bold uppercase px-2 py-0.5 rounded border border-[var(--theme-border)] text-[var(--theme-text-muted)]">
                  {selectedTerm.category}
                </span>
              </div>

              {/* Term Header */}
              <div className="mt-4">
                <h3 className="text-2xl font-black text-[var(--theme-text)] capitalize">
                  {selectedTerm.term}
                </h3>
                {selectedTerm.pronunciation && (
                  <span className="text-xs text-[var(--theme-text-muted)] italic font-mono mt-0.5 block">
                    /{selectedTerm.pronunciation}/
                  </span>
                )}
              </div>

              {/* Everyday Meaning */}
              <div className="mt-4 p-4 rounded-xl bg-[var(--theme-surface-subtle)] border border-[var(--theme-border)] space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)] block">
                  Everyday Meaning
                </span>
                <p className="text-base font-bold text-[var(--theme-text)]">
                  {selectedTerm.plainMeaning}
                </p>
              </div>

              {/* Concrete Real-Life Example */}
              <div className="mt-4 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)]">
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  <span>Real-Life Example</span>
                </div>
                <p className="text-xs sm:text-sm italic text-[var(--theme-text)] bg-amber-50/50 dark:bg-amber-950/20 p-3 rounded-lg border border-amber-200 dark:border-amber-900/40">
                  "{selectedTerm.realExample}"
                </p>
              </div>

              {/* Simpler Plain Alternative */}
              <div className="mt-4 p-3 rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface)] flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--theme-text-muted)]">
                  Plain English Alternative:
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                  {selectedTerm.simplerAlternative}
                </span>
              </div>
            </div>

            {/* Audio Pronunciation & Meaning */}
            <div className="pt-4 border-t border-[var(--theme-border)] flex items-center justify-between gap-3">
              <button
                onClick={() => speakDefinition(selectedTerm)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--theme-accent)] text-white font-bold hover:brightness-110 shadow-sm transition-all focus-visible:outline-none"
                aria-label={`Listen to definition for ${selectedTerm.term}`}
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>{isSpeakingDef ? 'Speaking...' : 'Speak Definition'}</span>
              </button>

              <button
                onClick={() => setSelectedTerm(null)}
                className="p-2.5 rounded-xl border border-[var(--theme-border)] hover:bg-[var(--theme-surface-subtle)] text-[var(--theme-text)]"
                aria-label="Close Jargon Inspector"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
