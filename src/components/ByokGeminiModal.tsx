/**
 * Optional AI Deep-Simplify (BYOK) Modal
 * Accepts user's own Gemini API key (in-memory only, never hardcoded).
 * Generates custom AI simplification using @google/genai SDK while keeping
 * the deterministic local NLP engine active as the default guarantee.
 */

import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, KeyRound, ShieldAlert, CheckCircle2, X, AlertCircle } from 'lucide-react';

interface ByokGeminiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCustomTextProcessed: (simplifiedSummary: string) => void;
  currentDocumentText: string;
}

export const ByokGeminiModal: React.FC<ByokGeminiModalProps> = ({
  isOpen,
  onClose,
  onCustomTextProcessed,
  currentDocumentText,
}) => {
  const [apiKey, setApiKey] = useState<string>('');
  const [promptText, setPromptText] = useState<string>(currentDocumentText);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleRunGenerativeAi = async () => {
    if (!apiKey.trim()) {
      setErrorMsg('Please enter your Gemini API key, or use the 100% on-device local engine.');
      return;
    }

    if (!promptText.trim()) {
      setErrorMsg('Please provide document text to simplify.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const ai = new GoogleGenAI({ apiKey: apiKey.trim() });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are an expert cognitive accessibility specialist. Simplify the following high-stakes document into 5th-grade plain English.
Decompose all medical, legal, or bureaucratic jargon into everyday words.
Provide:
1. IN PLAIN WORDS: 3-4 bullet points.
2. DEADLINES & NUMBERS: Exact dates and dollar amounts.
3. ACTION STEPS: 3-5 concrete action checklist items.
4. WATCH OUT: Critical warnings or penalties.

Document text:
${promptText}`,
      });

      const text = response.text || '';
      if (!text) {
        throw new Error('No content returned from model.');
      }

      setSuccessMsg('Successfully simplified document with Gemini AI!');
      setTimeout(() => {
        onCustomTextProcessed(text);
        onClose();
      }, 1000);
    } catch (err: any) {
      console.error('Gemini BYOK error:', err);
      setErrorMsg(err?.message || 'Failed to connect to Gemini API with the provided key.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="byok-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto"
    >
      <div className="w-full max-w-xl rounded-3xl border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[var(--theme-border)] px-6 py-4 bg-[var(--theme-surface)]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="byok-modal-title" className="text-base sm:text-lg font-black text-[var(--theme-text)]">
                Optional AI Deep-Simplify (BYOK)
              </h2>
              <span className="text-xs text-[var(--theme-text-muted)]">
                Bring-Your-Own-Key · In-Memory Only · Never Stored On Disk
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl border border-[var(--theme-border)] hover:bg-[var(--theme-surface-subtle)] text-[var(--theme-text)]"
            aria-label="Close BYOK Modal"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-300 flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" aria-hidden="true" />
            <div>
              <strong>Privacy &amp; Offline Guarantee:</strong> ClearStep works 100% locally in your browser with zero API keys required. This optional setting lets you test live generative simplification using your own temporary in-memory Gemini API key.
            </div>
          </div>

          <div>
            <label htmlFor="gemini-key-input" className="block text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)] mb-1">
              Gemini API Key (In-Memory Only)
            </label>
            <div className="relative">
              <input
                id="gemini-key-input"
                type="password"
                placeholder="AIzaSy..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full px-3 py-2.5 pl-9 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] text-sm focus-visible:outline-none"
              />
              <KeyRound className="absolute left-3 top-3 h-4 w-4 text-[var(--theme-text-muted)]" aria-hidden="true" />
            </div>
            <span className="text-[11px] text-[var(--theme-text-muted)] mt-1 block">
              Key resides only in React state and is discarded when you refresh.
            </span>
          </div>

          <div>
            <label htmlFor="byok-text-input" className="block text-xs font-bold uppercase tracking-wider text-[var(--theme-text-muted)] mb-1">
              Document Text to Simplify
            </label>
            <textarea
              id="byok-text-input"
              rows={4}
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              className="w-full p-3 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] text-xs font-mono focus-visible:outline-none"
            />
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-300 text-xs text-red-800 dark:text-red-300 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>{successMsg}</span>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-[var(--theme-border)] px-6 py-4 bg-[var(--theme-surface-subtle)]">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold rounded-xl border border-[var(--theme-border)] text-[var(--theme-text)] hover:bg-[var(--theme-surface)]"
          >
            Keep 100% Local Mode
          </button>

          <button
            onClick={handleRunGenerativeAi}
            disabled={isLoading}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold shadow-md transition-all disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{isLoading ? 'Generating Simplification...' : 'Run Gemini Simplification'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
