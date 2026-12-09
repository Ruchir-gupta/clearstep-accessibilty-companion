/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { SAMPLE_DOCUMENTS, SampleDocument } from './data/sampleDocuments';
import { simplifyDocument, SimplifiedResult } from './utils/simplifier';
import { splitIntoSentences } from './utils/readability';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { Header } from './components/Header';
import { PrivacyBanner } from './components/PrivacyBanner';
import { DocumentPicker } from './components/DocumentPicker';
import { ReadabilityImpactBar } from './components/ReadabilityImpactBar';
import { AccessibilityDock } from './components/AccessibilityDock';
import { PlainLanguageBreakdown } from './components/PlainLanguageBreakdown';
import { JargonDecoder } from './components/JargonDecoder';
import { SwitchAccessMode } from './components/SwitchAccessMode';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { WcagAuditModal } from './components/WcagAuditModal';
import { ByokGeminiModal } from './components/ByokGeminiModal';
import { PrintableActionSheet } from './components/PrintableActionSheet';
import { ShieldCheck, Sparkles, Sliders, CheckCircle2, Heart } from 'lucide-react';

function ClearStepApp() {
  const { settings, updateSetting, announceToScreenReader } = useAccessibility();

  // Navigation tab state
  const [activeTab, setActiveTab] = useState<'breakdown' | 'decoder' | 'switch'>('breakdown');

  // Document state
  const [currentDoc, setCurrentDoc] = useState<SampleDocument>(SAMPLE_DOCUMENTS[0]);
  const [customDocText, setCustomDocText] = useState<string>('');
  const [customDocTitle, setCustomDocTitle] = useState<string>('');

  // Modals & Drawers state
  const [isDockOpen, setIsDockOpen] = useState<boolean>(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState<boolean>(false);
  const [isByokModalOpen, setIsByokModalOpen] = useState<boolean>(false);

  // Checklist state stored in localStorage per document
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(`clearstep_checks_${SAMPLE_DOCUMENTS[0].id}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Audio sentence-by-sentence player state
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState<number>(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

  // Active raw text
  const activeRawText = useMemo(() => {
    if (currentDoc.id === 'doc-custom' && customDocText) {
      return customDocText;
    }
    return currentDoc.rawText;
  }, [currentDoc, customDocText]);

  const activeTitle = useMemo(() => {
    if (currentDoc.id === 'doc-custom' && customDocTitle) {
      return customDocTitle;
    }
    return currentDoc.title;
  }, [currentDoc, customDocTitle]);

  // Run local deterministic simplification whenever text or checklist changes
  const simplified: SimplifiedResult = useMemo(() => {
    return simplifyDocument(activeRawText, checklistState, currentDoc.id !== 'doc-custom' ? currentDoc : undefined);
  }, [activeRawText, checklistState, currentDoc]);

  // Audio sentences for read-aloud
  const speakableSentences = useMemo(() => {
    if (activeTab === 'breakdown') {
      return simplified.plainWordsSummary;
    }
    return splitIntoSentences(activeRawText);
  }, [activeTab, simplified.plainWordsSummary, activeRawText]);

  // Handle document selection
  const handleSelectSample = (doc: SampleDocument) => {
    setCurrentDoc(doc);
    setIsAudioPlaying(false);
    setCurrentSentenceIndex(0);

    try {
      const saved = localStorage.getItem(`clearstep_checks_${doc.id}`);
      setChecklistState(saved ? JSON.parse(saved) : {});
    } catch {
      setChecklistState({});
    }

    announceToScreenReader(`Loaded document: ${doc.title}. Flesch-Kincaid grade reduced to plain English.`);
  };

  // Handle custom text
  const handleCustomTextSubmit = (text: string, title?: string) => {
    const customDoc: SampleDocument = {
      id: 'doc-custom',
      category: 'civic',
      title: title || 'Custom Uploaded Document',
      badge: 'User Input',
      iconName: 'FileEdit',
      summaryPitch: 'Locally analyzed text',
      rawText: text,
    };
    setCustomDocText(text);
    setCustomDocTitle(title || 'Custom Uploaded Document');
    setCurrentDoc(customDoc);
    setIsAudioPlaying(false);
    setCurrentSentenceIndex(0);
    setChecklistState({});

    announceToScreenReader('Analyzed custom document. Readability metrics and checklists generated.');
  };

  // Toggle checklist step
  const handleToggleChecklistStep = (stepId: string) => {
    setChecklistState((prev) => {
      const next = { ...prev, [stepId]: !prev[stepId] };
      try {
        localStorage.setItem(`clearstep_checks_${currentDoc.id}`, JSON.stringify(next));
      } catch {
        // ignore
      }
      announceToScreenReader(`Step marked ${next[stepId] ? 'completed' : 'pending'}`);
      return next;
    });
  };

  // Reset checklist
  const handleResetChecklist = () => {
    setChecklistState({});
    try {
      localStorage.removeItem(`clearstep_checks_${currentDoc.id}`);
    } catch {
      // ignore
    }
    announceToScreenReader('Checklist reset to unchecked');
  };

  // Print sheet
  const handlePrintSheet = useCallback(() => {
    window.print();
  }, []);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey) {
        if (e.key === '1') {
          setActiveTab('breakdown');
          announceToScreenReader('Switched to Action Breakdown');
        } else if (e.key === '2') {
          setActiveTab('decoder');
          announceToScreenReader('Switched to Jargon Decoder');
        } else if (e.key === '3' || e.key === 's' || e.key === 'S') {
          setActiveTab('switch');
          announceToScreenReader('Switched to Single-Switch Mode');
        } else if (e.key === 'c' || e.key === 'C') {
          setIsDockOpen((prev) => !prev);
        } else if (e.key === 'r' || e.key === 'R') {
          updateSetting('focusRulerEnabled', !settings.focusRulerEnabled);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [settings.focusRulerEnabled, updateSetting, announceToScreenReader]);

  return (
    <div className="min-h-screen flex flex-col transition-colors selection:bg-[var(--theme-accent)] selection:text-white">
      {/* Keyboard-accessible Skip Link as first focusable element */}
      <a href="#main-content" className="skip-to-main-link">
        Skip to main document content
      </a>

      {/* Top Header strictly adhering to Top Bar Contract */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onToggleA11yDock={() => setIsDockOpen(!isDockOpen)}
        onOpenAuditModal={() => setIsAuditModalOpen(true)}
        isDockOpen={isDockOpen}
      />

      {/* Permanent On-Device Privacy Guarantee Banner */}
      <PrivacyBanner onOpenByokModal={() => setIsByokModalOpen(true)} />

      {/* Document Picker Bar (Samples + Custom upload) */}
      <DocumentPicker
        currentDocId={currentDoc.id}
        onSelectSample={handleSelectSample}
        onCustomTextSubmit={handleCustomTextSubmit}
      />

      {/* Real Readability Impact Bar */}
      <ReadabilityImpactBar
        originalMetrics={simplified.originalMetrics}
        simplifiedMetrics={simplified.simplifiedMetrics}
        jargonCount={simplified.jargonDetected.length}
      />

      {/* Main Workspace Content Area */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 md:py-8 focus-visible:outline-none">
        {activeTab === 'breakdown' && (
          <PlainLanguageBreakdown
            simplified={simplified}
            onToggleChecklistStep={handleToggleChecklistStep}
            onResetChecklist={handleResetChecklist}
            onPrintSheet={handlePrintSheet}
            currentSpeakingIndex={isAudioPlaying ? currentSentenceIndex : -1}
            category={currentDoc.category}
          />
        )}

        {activeTab === 'decoder' && (
          <JargonDecoder simplified={simplified} category={currentDoc.category} />
        )}

        {activeTab === 'switch' && (
          <SwitchAccessMode
            simplified={simplified}
            onToggleChecklistStep={handleToggleChecklistStep}
            onExit={() => setActiveTab('breakdown')}
          />
        )}
      </main>

      {/* Persistent Collapsible Comfort Dock */}
      <AccessibilityDock
        isOpen={isDockOpen}
        onClose={() => setIsDockOpen(false)}
      />

      {/* Synchronized Read-Aloud Audio Player (Sentence by sentence) */}
      {activeTab !== 'switch' && (
        <AudioPlayerBar
          sentences={speakableSentences}
          currentSentenceIndex={currentSentenceIndex}
          onSentenceChange={setCurrentSentenceIndex}
          isPlaying={isAudioPlaying}
          setIsPlaying={setIsAudioPlaying}
        />
      )}

      {/* Live WCAG 2.2 AAA Audit Modal */}
      <WcagAuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
        onPrintSheet={handlePrintSheet}
      />

      {/* Optional AI Deep-Simplify BYOK Modal */}
      <ByokGeminiModal
        isOpen={isByokModalOpen}
        onClose={() => setIsByokModalOpen(false)}
        onCustomTextProcessed={(newSummary) => {
          handleCustomTextSubmit(newSummary, 'AI Deep-Simplified Document');
        }}
        currentDocumentText={activeRawText}
      />

      {/* Hidden Print-Only Action Sheet */}
      <PrintableActionSheet
        documentTitle={activeTitle}
        simplified={simplified}
      />

      {/* Clean Accessible Footer */}
      <footer className="border-t border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 py-6 sm:px-8 mt-auto text-xs text-[var(--theme-text-muted)] no-print">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[var(--theme-text)]">ClearStep</span>
            <span>·</span>
            <span>WCAG 2.2 AAA Cognitive, Visual & Motor Autonomy Companion</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsAuditModalOpen(true)}
              className="hover:text-[var(--theme-text)] underline underline-offset-4"
            >
              WCAG Contrast Audit
            </button>
            <button
              onClick={() => setIsDockOpen(true)}
              className="hover:text-[var(--theme-text)] underline underline-offset-4"
            >
              Comfort Dock
            </button>
            <span>100% On-Device Privacy Guaranteed</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AccessibilityProvider>
      <ClearStepApp />
    </AccessibilityProvider>
  );
}
