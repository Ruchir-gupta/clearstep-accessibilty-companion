/**
 * High-Stakes Document Picker Bar + Custom Input / Upload Modal
 */

import React, { useState, useRef } from 'react';
import { SAMPLE_DOCUMENTS, SampleDocument } from '../data/sampleDocuments';
import { Activity, Building2, Home, GraduationCap, FileEdit, Upload, Check } from 'lucide-react';

interface DocumentPickerProps {
  currentDocId: string;
  onSelectSample: (doc: SampleDocument) => void;
  onCustomTextSubmit: (text: string, title?: string) => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Activity,
  Building2,
  Home,
  GraduationCap,
};

export const DocumentPicker: React.FC<DocumentPickerProps> = ({
  currentDocId,
  onSelectSample,
  onCustomTextSubmit,
}) => {
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customText, setCustomText] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setCustomText(content);
        setCustomTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    };
    reader.readAsText(file);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;
    onCustomTextSubmit(customText, customTitle || 'Custom Uploaded Document');
    setIsCustomMode(false);
  };

  return (
    <section
      aria-label="Document Selection"
      className="border-b border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 py-3 sm:px-8 transition-colors"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-2">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--theme-text-muted)]">
              Select Document to Clarify
            </h2>
          </div>
          <span className="text-xs text-[var(--theme-text-muted)] hidden md:inline">
            Parsed entirely on-device with zero telemetry
          </span>
        </div>

        {/* 4 Sample Documents + Custom Input Button */}
        <div
          role="tablist"
          aria-label="Preset Documents and Custom Input"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5"
        >
          {SAMPLE_DOCUMENTS.map((doc) => {
            const Icon = ICON_MAP[doc.iconName] || Activity;
            const isSelected = currentDocId === doc.id && !isCustomMode;

            return (
              <button
                key={doc.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setIsCustomMode(false);
                  onSelectSample(doc);
                }}
                className={`flex flex-col text-left p-3 rounded-xl border-2 transition-all relative ${
                  isSelected
                    ? 'border-[var(--theme-accent)] bg-[var(--theme-surface-subtle)] shadow-sm'
                    : 'border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-accent)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--theme-text-muted)]">
                    <Icon className="h-4 w-4 text-[var(--theme-accent)] shrink-0" />
                    <span>{doc.badge}</span>
                  </div>
                  {isSelected && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--theme-accent)] text-white text-xs">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  )}
                </div>
                <span className="text-xs sm:text-sm font-bold text-[var(--theme-text)] line-clamp-1">
                  {doc.title}
                </span>
                <span className="text-xs text-[var(--theme-text-muted)] line-clamp-1 mt-0.5">
                  {doc.summaryPitch}
                </span>
              </button>
            );
          })}

          {/* Custom Paste / Upload Button */}
          <button
            role="tab"
            aria-selected={isCustomMode || currentDocId === 'doc-custom'}
            onClick={() => setIsCustomMode(!isCustomMode)}
            className={`flex flex-col justify-center text-left p-3 rounded-xl border-2 transition-all ${
              isCustomMode || currentDocId === 'doc-custom'
                ? 'border-[var(--theme-accent)] bg-[var(--theme-surface-subtle)]'
                : 'border-dashed border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-accent)]'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--theme-accent)] mb-1">
              <FileEdit className="h-4 w-4" aria-hidden="true" />
              <span>Paste / Upload</span>
            </div>
            <span className="text-xs sm:text-sm font-bold text-[var(--theme-text)]">
              Custom Document
            </span>
            <span className="text-xs text-[var(--theme-text-muted)] mt-0.5">
              Paste or load any .txt
            </span>
          </button>
        </div>

        {/* Custom Textarea Expansion Panel */}
        {isCustomMode && (
          <form
            onSubmit={handleCustomSubmit}
            className="mt-4 p-4 rounded-xl border-2 border-[var(--theme-accent)] bg-[var(--theme-surface-subtle)] transition-all animate-fadeIn"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div>
                <h3 className="text-sm font-bold text-[var(--theme-text)]">
                  Paste High-Stakes Notice, Letter or Medical Instructions
                </h3>
                <p className="text-xs text-[var(--theme-text-muted)]">
                  The local NLP engine will compute Flesch-Kincaid grade, decode medical/legal jargon, and extract dates & checklists.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".txt,.md,.rtf"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="txt-file-upload"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:bg-[var(--theme-surface-subtle)] text-[var(--theme-text)]"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Upload .txt</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Document Title (e.g., My Notice, Prescription Warning, Lease)"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] focus-visible:outline-none"
              />

              <textarea
                rows={5}
                required
                placeholder="Paste your dense document text here... (medical discharge summary, bank fee letter, legal renewal notice, etc.)"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                className="w-full p-3 text-sm rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] focus-visible:outline-none"
              />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCustomMode(false)}
                  className="px-4 py-2 text-xs font-bold rounded-lg border border-[var(--theme-border)] text-[var(--theme-text)] hover:bg-[var(--theme-surface)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold rounded-lg bg-[var(--theme-accent)] text-white hover:brightness-110 shadow-sm transition-all"
                >
                  Clarify & Simplify On-Device
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
