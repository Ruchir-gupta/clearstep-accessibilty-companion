/**
 * Synchronized Read-Aloud Audio Player
 * Powered by Web Speech API window.speechSynthesis.
 * Sentence-by-sentence playback with live highlighting, speed, voice, and jump controls.
 */

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Play, Pause, Square, SkipBack, SkipForward, Volume2, Gauge } from 'lucide-react';

interface AudioPlayerBarProps {
  sentences: string[];
  currentSentenceIndex: number;
  onSentenceChange: (index: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  sentences,
  currentSentenceIndex,
  onSentenceChange,
  isPlaying,
  setIsPlaying,
}) => {
  const [rate, setRate] = useState<number>(1.0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceUri, setSelectedVoiceUri] = useState<string>('');
  const [isSupported, setIsSupported] = useState<boolean>(true);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Load available speech synthesis voices
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSupported(false);
      return;
    }

    const updateVoices = () => {
      const avail = window.speechSynthesis.getVoices();
      if (avail.length > 0) {
        setVoices(avail);
        // Default to natural English/Indian-English or friendly female voice when available
        const preferredVoice = avail.find(v => 
          v.lang === 'en-IN' ||
          v.name.includes('Indian') ||
          v.name.includes('Natural') || 
          v.name.includes('Google') || 
          v.name.includes('Samantha') || 
          v.name.includes('Victoria') ||
          v.name.includes('Jenny') ||
          (v.lang.startsWith('en') && v.default)
        ) || avail.find(v => v.lang.startsWith('en')) || avail[0];

        if (preferredVoice && !selectedVoiceUri) {
          setSelectedVoiceUri(preferredVoice.voiceURI);
        }
      }
    };

    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [selectedVoiceUri]);

  const speakSentence = useCallback((index: number) => {
    if (!('speechSynthesis' in window)) return;
    if (index < 0 || index >= sentences.length) {
      setIsPlaying(false);
      return;
    }

    window.speechSynthesis.cancel();

    const text = sentences[index];
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;

    if (selectedVoiceUri) {
      const voiceObj = voices.find(v => v.voiceURI === selectedVoiceUri);
      if (voiceObj) utterance.voice = voiceObj;
    }

    utterance.onend = () => {
      if (index + 1 < sentences.length) {
        onSentenceChange(index + 1);
      } else {
        setIsPlaying(false);
        onSentenceChange(0);
      }
    };

    utterance.onerror = (e) => {
      // SpeechSynthesis error fallback
      console.warn('SpeechSynthesis error:', e);
      setIsPlaying(false);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [sentences, rate, selectedVoiceUri, voices, onSentenceChange, setIsPlaying]);

  useEffect(() => {
    if (isPlaying) {
      speakSentence(currentSentenceIndex);
    } else {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  }, [isPlaying, currentSentenceIndex, speakSentence]);

  const togglePlay = () => {
    if (!isSupported) return;
    setIsPlaying(!isPlaying);
  };

  const handleStop = () => {
    setIsPlaying(false);
    onSentenceChange(0);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handlePrev = () => {
    const nextIdx = Math.max(0, currentSentenceIndex - 1);
    onSentenceChange(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = Math.min(sentences.length - 1, currentSentenceIndex + 1);
    onSentenceChange(nextIdx);
  };

  if (!isSupported) {
    return (
      <div className="border-b border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 py-2 text-xs text-[var(--theme-text-muted)] text-center">
        Speech synthesis is not supported in this browser.
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="Synchronized Audio Reader Controls"
      className="sticky bottom-0 z-30 border-t-2 border-[var(--theme-border)] bg-[var(--theme-surface)] px-3 py-2 sm:px-8 sm:py-3 shadow-lg transition-colors"
    >
      <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        {/* Playback Transport Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={togglePlay}
            className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl bg-[var(--theme-accent)] text-white text-xs sm:text-sm font-bold hover:brightness-110 shadow-sm transition-all focus-visible:outline-none"
            aria-label={isPlaying ? 'Pause Read Aloud' : 'Start Reading Aloud Sentence by Sentence'}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>Read Aloud</span>
              </>
            )}
          </button>

          <button
            onClick={handleStop}
            className="p-1.5 sm:p-2.5 rounded-xl border border-[var(--theme-border)] text-[var(--theme-text)] hover:bg-[var(--theme-surface-subtle)] transition-colors"
            aria-label="Stop Reading"
            title="Stop Audio Playback"
          >
            <Square className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>

          <button
            onClick={handlePrev}
            disabled={currentSentenceIndex <= 0}
            className="p-1.5 sm:p-2.5 rounded-xl border border-[var(--theme-border)] text-[var(--theme-text)] hover:bg-[var(--theme-surface-subtle)] disabled:opacity-40 transition-colors"
            aria-label="Previous Sentence"
          >
            <SkipBack className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>

          <button
            onClick={handleNext}
            disabled={currentSentenceIndex >= sentences.length - 1}
            className="p-1.5 sm:p-2.5 rounded-xl border border-[var(--theme-border)] text-[var(--theme-text)] hover:bg-[var(--theme-surface-subtle)] disabled:opacity-40 transition-colors"
            aria-label="Next Sentence"
          >
            <SkipForward className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Current sentence indicator */}
        <div className="flex-1 min-w-[200px] hidden md:block">
          <div className="text-xs font-semibold text-[var(--theme-text-muted)] flex items-center justify-between mb-1">
            <span className="flex items-center gap-1.5">
              <Volume2 className="h-3.5 w-3.5 text-[var(--theme-accent)]" aria-hidden="true" />
              <span>Speaking Sentence {currentSentenceIndex + 1} of {sentences.length}</span>
            </span>
            <span className="font-mono text-[11px]">
              {Math.round(((currentSentenceIndex + 1) / Math.max(1, sentences.length)) * 100)}%
            </span>
          </div>
          <p className="text-xs text-[var(--theme-text)] line-clamp-1 italic bg-[var(--theme-surface-subtle)] px-2.5 py-1 rounded border border-[var(--theme-border)]">
            "{sentences[currentSentenceIndex] || 'Select play to begin...'}"
          </p>
        </div>

        {/* Speed & Voice selectors */}
        <div className="flex items-center gap-3">
          {/* Speed */}
          <div className="flex items-center gap-1 text-xs font-semibold text-[var(--theme-text)]">
            <Gauge className="h-3.5 w-3.5 text-[var(--theme-text-muted)]" aria-hidden="true" />
            <label htmlFor="audio-speed-select" className="sr-only">Reading Speed</label>
            <select
              id="audio-speed-select"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="px-2 py-1.5 rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] text-xs font-bold cursor-pointer"
            >
              <option value={0.75}>0.75x Slow</option>
              <option value={1.0}>1.0x Normal</option>
              <option value={1.25}>1.25x Fast</option>
              <option value={1.5}>1.5x Brisk</option>
            </select>
          </div>

          {/* Voice Selector */}
          <div className="flex items-center gap-1.5 text-xs text-[var(--theme-text)]">
            <Volume2 className="h-3.5 w-3.5 text-[var(--theme-text-muted)] shrink-0" aria-hidden="true" />
            <label htmlFor="voice-select" className="text-xs font-semibold whitespace-nowrap shrink-0 text-[var(--theme-text-muted)]">
              TTS Reader:
            </label>
            <select
              id="voice-select"
              value={selectedVoiceUri}
              onChange={(e) => setSelectedVoiceUri(e.target.value)}
              aria-label="Text-to-Speech Reader Voice Selection"
              className="max-w-[130px] sm:max-w-[190px] truncate px-2 py-1.5 rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] text-xs font-medium cursor-pointer"
            >
              {voices.length === 0 ? (
                <option value="">Default System Voice</option>
              ) : (
                voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))
              )}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
