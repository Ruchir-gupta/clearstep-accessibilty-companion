/**
 * Flesch-Kincaid Grade Level & Reading Ease Calculations
 * WCAG 2.2 AAA readability metrics & word analysis.
 */

export interface ReadabilityMetrics {
  wordCount: number;
  sentenceCount: number;
  syllableCount: number;
  gradeLevel: number;
  readingEase: number;
  estimatedMinutesOriginal: number;
  estimatedMinutesSimplified: number;
  minutesSaved: number;
  complexityLabel: string;
}

/**
 * Counts syllables in an English word accurately using phonetic heuristics
 */
export function countWordSyllables(rawWord: string): number {
  const word = rawWord.toLowerCase().replace(/[^a-z]/g, '');
  if (!word) return 0;
  if (word.length <= 3) return 1;

  // Handle distinct vowel hiatuses and prefixes like "contra-in", "re-in", "pre-", "eous", "uous", "ious", "iate"
  let processed = word
    .replace(/contra/g, 'contra-')
    .replace(/rein/g, 're-in')
    .replace(/pre/g, 'pre-')
    .replace(/eous/g, 'e-ous')
    .replace(/uous/g, 'u-ous')
    .replace(/ious/g, 'i-ous')
    .replace(/iate/g, 'i-ate')
    .replace(/uat/g, 'u-at');

  let cleaned = processed
    .replace(/(?:[^laeiouy]|ed|es|e)$/, '')
    .replace(/^y/, '');

  if (!cleaned) return 1;

  const matches = cleaned.match(/[aeiouy]{1,2}/g);
  let syllables = matches ? matches.length : 1;

  if (word.endsWith('tion') || word.endsWith('sion') || word.endsWith('cian')) {
    syllables = Math.max(syllables, 2);
  }
  if (word.endsWith('sm') || word.endsWith('thm')) {
    syllables += 1;
  }

  return Math.max(1, syllables);
}

/**
 * Splits text into readable sentences while preserving acronyms/abbreviations
 */
export function splitIntoSentences(text: string): string[] {
  if (!text || !text.trim()) return [];

  // Protect common abbreviations and numbers
  const protectedText = text
    .replace(/(?:Dr|Mr|Mrs|Ms|vs|approx|e\.g|i\.e|no|min|max|dept|st)\./gi, (m) => m.replace('.', '§§DOT§§'))
    .replace(/(\d+)\.(\d+)/g, '$1§§DOT§§$2');

  // Split on paragraph breaks, headers ending with colons, or punctuation
  const rawSentences = protectedText.split(/(?:[.!?]+(?:\s+|\n+|$))|(?:\n{2,})|(?:\n(?=[A-Z0-9\s—–|]+:))/);
  
  return rawSentences
    .map(s => s.replace(/§§DOT§§/g, '.').replace(/\s+/g, ' ').trim())
    .filter(s => s.length > 2 && !/^[A-Z\s—–|]+:?$/.test(s));
}

/**
 * Tokenizes text into words
 */
export function extractWords(text: string): string[] {
  if (!text || !text.trim()) return [];
  const words = text.match(/[A-Za-z0-9'’-]+/g) || [];
  return words.filter(w => w.replace(/[^A-Za-z0-9]/g, '').length > 0);
}

/**
 * Calculates Flesch-Kincaid Grade Level:
 * FKGL = 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59
 */
export function calculateFleschKincaidGrade(words: number, sentences: number, syllables: number): number {
  if (words === 0 || sentences === 0) return 0;
  const grade = 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59;
  return Math.max(1, Math.min(20, Math.round(grade * 10) / 10));
}

/**
 * Calculates Flesch Reading Ease:
 * FRE = 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words)
 */
export function calculateFleschReadingEase(words: number, sentences: number, syllables: number): number {
  if (words === 0 || sentences === 0) return 100;
  const ease = 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words);
  return Math.max(0, Math.min(100, Math.round(ease * 10) / 10));
}

export function getComplexityLabel(grade: number): string {
  if (grade <= 5.9) return 'Easy / Primary Reading (Grade 5 or below)';
  if (grade <= 8.9) return 'Standard Plain English (Grades 6–8)';
  if (grade <= 12.0) return 'High School / Dense (Grades 9–12)';
  if (grade <= 15.0) return 'College Level Bureaucracy (Grades 13–15)';
  return 'Dense Post-Graduate / Legal-Medical Jargon';
}

/**
 * Computes full readability metrics
 */
export function analyzeReadability(text: string): ReadabilityMetrics {
  const sentences = splitIntoSentences(text);
  const words = extractWords(text);

  const sentenceCount = Math.max(1, sentences.length);
  const wordCount = Math.max(1, words.length);
  
  let totalSyllables = 0;
  for (const word of words) {
    totalSyllables += countWordSyllables(word);
  }

  const gradeLevel = calculateFleschKincaidGrade(wordCount, sentenceCount, totalSyllables);
  const readingEase = calculateFleschReadingEase(wordCount, sentenceCount, totalSyllables);

  // High-stress / dense documents read at ~130 WPM; plain English at ~200 WPM
  const estimatedMinutesOriginal = Math.max(0.5, Math.round((wordCount / 130) * 10) / 10);
  const estimatedMinutesSimplified = Math.max(0.3, Math.round((wordCount / 210) * 10) / 10);
  const minutesSaved = Math.max(0.1, +(estimatedMinutesOriginal - estimatedMinutesSimplified).toFixed(1));

  return {
    wordCount,
    sentenceCount,
    syllableCount: totalSyllables,
    gradeLevel,
    readingEase,
    estimatedMinutesOriginal,
    estimatedMinutesSimplified,
    minutesSaved,
    complexityLabel: getComplexityLabel(gradeLevel),
  };
}
