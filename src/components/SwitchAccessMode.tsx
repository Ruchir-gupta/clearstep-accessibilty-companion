/**
 * Module E: Motor-Impairment 1-Button Switch-Access Mode (Tab 3 — Flagship Assistive Tech Feature)
 * 1 giant card at a time, Auto-Scan focus timer (1.5s, 2.5s, 4.0s),
 * Single-Switch Trigger (Spacebar, Enter, or giant click bar),
 * and Web Speech Recognition voice control fallback.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SimplifiedResult } from '../utils/simplifier';
import {
  Volume2,
  CheckCircle2,
  SkipForward,
  SkipBack,
  LogOut,
  Mic,
  MicOff,
  Timer,
  Play,
  Pause,
  AlertTriangle,
} from 'lucide-react';

interface SwitchAccessModeProps {
  simplified: SimplifiedResult;
  onToggleChecklistStep: (stepId: string) => void;
  onExit: () => void;
}

type SwitchActionId = 'read' | 'toggle-done' | 'next' | 'prev' | 'exit';

const SCAN_ACTIONS: Array<{ id: SwitchActionId; label: string; icon: React.FC<{ className?: string }> }> = [
  { id: 'read', label: 'Read Card Aloud', icon: Volume2 },
  { id: 'toggle-done', label: 'Mark Done / Undo', icon: CheckCircle2 },
  { id: 'next', label: 'Next Step', icon: SkipForward },
  { id: 'prev', label: 'Previous Step', icon: SkipBack },
  { id: 'exit', label: 'Exit Switch Mode', icon: LogOut },
];

export const SwitchAccessMode: React.FC<SwitchAccessModeProps> = ({
  simplified,
  onToggleChecklistStep,
  onExit,
}) => {
  const steps = simplified.actionChecklist;
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [activeActionIndex, setActiveActionIndex] = useState<number>(0);
  const [isAutoScanActive, setIsAutoScanActive] = useState<boolean>(true);
  const [scanIntervalSeconds, setScanIntervalSeconds] = useState<number>(2.5);

  // Speech Recognition state
  const [isVoiceListening, setIsVoiceListening] = useState<boolean>(false);
  const [voiceTranscript, setVoiceTranscript] = useState<string>('');
  const [voiceSupported, setVoiceSupported] = useState<boolean>(true);
  const recognitionRef = useRef<any>(null);

  const currentStep = steps[currentStepIndex] || steps[0];

  // Action executor
  const executeAction = useCallback((actionId: SwitchActionId) => {
    if (!currentStep) return;

    if (actionId === 'read') {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(
          `Action ${currentStepIndex + 1} of ${steps.length}. ${currentStep.text}. ${
            currentStep.isCompleted ? 'Currently marked done.' : 'Pending completion.'
          }`
        );
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      }
    } else if (actionId === 'toggle-done') {
      onToggleChecklistStep(currentStep.id);
    } else if (actionId === 'next') {
      setCurrentStepIndex((prev) => (prev + 1 < steps.length ? prev + 1 : 0));
    } else if (actionId === 'prev') {
      setCurrentStepIndex((prev) => (prev > 0 ? prev - 1 : steps.length - 1));
    } else if (actionId === 'exit') {
      onExit();
    }
  }, [currentStep, currentStepIndex, steps.length, onToggleChecklistStep, onExit]);

  // Single-Switch Trigger: Spacebar or Enter anywhere on the page
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid intercepting input/textarea
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        const currentAction = SCAN_ACTIONS[activeActionIndex];
        executeAction(currentAction.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeActionIndex, executeAction]);

  // Auto-scanning timer
  useEffect(() => {
    if (!isAutoScanActive) return;

    const timer = setInterval(() => {
      setActiveActionIndex((prev) => (prev + 1) % SCAN_ACTIONS.length);
    }, scanIntervalSeconds * 1000);

    return () => clearInterval(timer);
  }, [isAutoScanActive, scanIntervalSeconds]);

  // Voice recognition setup
  useEffect(() => {
    const SpeechRecognitionAPI =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setVoiceSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        const lastResult = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
        setVoiceTranscript(lastResult);

        if (lastResult.includes('next')) {
          executeAction('next');
        } else if (lastResult.includes('back') || lastResult.includes('previous')) {
          executeAction('prev');
        } else if (lastResult.includes('read') || lastResult.includes('speak')) {
          executeAction('read');
        } else if (lastResult.includes('done') || lastResult.includes('check') || lastResult.includes('complete')) {
          executeAction('toggle-done');
        } else if (lastResult.includes('exit') || lastResult.includes('stop')) {
          executeAction('exit');
        }
      };

      recognition.onerror = () => {
        setIsVoiceListening(false);
      };

      recognition.onend = () => {
        if (isVoiceListening) {
          try {
            recognition.start();
          } catch {
            // ignore
          }
        }
      };

      recognitionRef.current = recognition;
    } catch {
      setVoiceSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, [executeAction, isVoiceListening]);

  const toggleVoice = () => {
    if (!voiceSupported || !recognitionRef.current) return;
    if (isVoiceListening) {
      recognitionRef.current.stop();
      setIsVoiceListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsVoiceListening(true);
      } catch (err) {
        console.warn('Voice start failed:', err);
      }
    }
  };

  return (
    <div
      role="region"
      aria-label="Motor-Impairment Single-Switch Access Environment"
      className="max-w-5xl mx-auto space-y-6 pb-24"
    >
      {/* Top switch config bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl border-2 border-[var(--theme-border)] bg-[var(--theme-surface)]">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] block">
            Motor Autonomy Engine
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-[var(--theme-text)]">
            1-Button Switch Access Mode
          </h2>
        </div>

        {/* Scan timer selector & voice toggle */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Auto Scan Toggle */}
          <button
            onClick={() => setIsAutoScanActive(!isAutoScanActive)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
              isAutoScanActive
                ? 'border-[var(--theme-accent)] bg-[var(--theme-surface-subtle)] text-[var(--theme-text)]'
                : 'border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-muted)]'
            }`}
          >
            {isAutoScanActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            <span>Auto-Scan: {isAutoScanActive ? 'Active' : 'Paused'}</span>
          </button>

          {/* Scan speed */}
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--theme-text)]">
            <Timer className="h-4 w-4 text-[var(--theme-text-muted)]" aria-hidden="true" />
            <select
              value={scanIntervalSeconds}
              onChange={(e) => setScanIntervalSeconds(Number(e.target.value))}
              className="px-2 py-1.5 rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] text-xs font-bold cursor-pointer"
              aria-label="Scanning Cycle Interval"
            >
              <option value={1.5}>Fast (1.5s)</option>
              <option value={2.5}>Balanced (2.5s)</option>
              <option value={4.0}>Relaxed (4.0s)</option>
            </select>
          </div>

          {/* Voice Command Toggle */}
          {voiceSupported && (
            <button
              onClick={toggleVoice}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                isVoiceListening
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                  : 'border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-muted)]'
              }`}
              aria-pressed={isVoiceListening}
            >
              {isVoiceListening ? <Mic className="h-4 w-4 text-emerald-600 animate-pulse" /> : <MicOff className="h-4 w-4" />}
              <span>Voice: {isVoiceListening ? 'Listening ("next", "done")' : 'Off'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Single Giant Card */}
      {currentStep && (
        <section
          aria-labelledby="switch-card-heading"
          className="p-8 sm:p-12 rounded-3xl border-4 border-[var(--theme-border)] bg-[var(--theme-surface)] shadow-xl flex flex-col justify-between min-h-[380px] transition-all"
        >
          <div>
            {/* Step header */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b-2 border-[var(--theme-border)] mb-6">
              <span className="text-base sm:text-lg font-bold font-mono uppercase tracking-wider text-[var(--theme-accent)]">
                Step {currentStepIndex + 1} of {steps.length}
              </span>
              <span
                className={`text-sm sm:text-base font-bold px-4 py-1.5 rounded-full border-2 ${
                  currentStep.isCompleted
                    ? 'border-emerald-600 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200'
                    : 'border-amber-600 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200'
                }`}
              >
                {currentStep.isCompleted ? '✓ Marked Completed' : 'Pending Action'}
              </span>
            </div>

            {/* Step main text in giant readable typography */}
            <h3
              id="switch-card-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight text-[var(--theme-text)] mb-4"
            >
              {currentStep.text}
            </h3>

            {currentStep.detail && (
              <p className="text-base sm:text-lg text-[var(--theme-text-muted)] bg-[var(--theme-surface-subtle)] p-4 rounded-2xl border border-[var(--theme-border)]">
                {currentStep.detail}
              </p>
            )}

            {currentStep.priority === 'high' && (
              <div className="mt-4 flex items-center gap-2 p-3 rounded-xl border-2 border-red-400 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200 text-sm font-bold">
                <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Urgent High-Priority Requirement</span>
              </div>
            )}
          </div>

          {/* Quick Voice transcript hint */}
          {isVoiceListening && voiceTranscript && (
            <div className="mt-4 text-xs font-mono text-emerald-700 dark:text-emerald-400">
              Heard command: "{voiceTranscript}"
            </div>
          )}
        </section>
      )}

      {/* Action Buttons Row with Auto-Scanning Focus Frame */}
      <div
        role="group"
        aria-label="Switch Mode Action Cycle"
        className="grid grid-cols-2 sm:grid-cols-5 gap-3"
      >
        {SCAN_ACTIONS.map((action, idx) => {
          const Icon = action.icon;
          const isScanning = isAutoScanActive && activeActionIndex === idx;

          return (
            <button
              key={action.id}
              onClick={() => {
                setActiveActionIndex(idx);
                executeAction(action.id);
              }}
              className={`flex flex-col items-center justify-center p-4 sm:p-5 rounded-2xl border-2 font-bold text-center transition-all ${
                isScanning
                  ? 'switch-scan-active bg-[var(--theme-text)] text-[var(--theme-bg)]'
                  : 'border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] hover:border-[var(--theme-accent)]'
              }`}
              aria-label={`Action ${idx + 1}: ${action.label}`}
            >
              <Icon className="h-6 w-6 mb-2" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-extrabold leading-tight">{action.label}</span>
            </button>
          );
        })}
      </div>

      {/* Giant Bottom Single-Switch Trigger Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[var(--theme-surface)] border-t-4 border-[var(--theme-border)] p-3 shadow-2xl">
        <button
          onClick={() => {
            const currentAction = SCAN_ACTIONS[activeActionIndex];
            executeAction(currentAction.id);
          }}
          className="w-full py-4 sm:py-5 px-6 rounded-2xl bg-[var(--theme-accent)] hover:brightness-110 text-white text-base sm:text-xl font-black uppercase tracking-wider shadow-lg transition-all focus-visible:outline-none flex items-center justify-center gap-3"
          aria-label={`Execute highlighted action: ${SCAN_ACTIONS[activeActionIndex].label}`}
        >
          <span>SINGLE-SWITCH TRIGGER — Execute: "{SCAN_ACTIONS[activeActionIndex].label}"</span>
          <span className="hidden md:inline-block text-xs font-mono bg-white/20 px-2 py-1 rounded">
            (or press Spacebar / Enter)
          </span>
        </button>
      </div>
    </div>
  );
};
