/**
 * Bionic Reading Anchor Utility
 * Splits each word into anchor (first 40-50% characters) and tail for eye tracking.
 */

export interface BionicWord {
  prefixPunct: string;
  anchor: string;
  tail: string;
  suffixPunct: string;
  isJargon?: boolean;
  jargonKey?: string;
}

export function parseBionicWord(rawWord: string): BionicWord {
  const match = rawWord.match(/^([^A-Za-z0-9]*)([A-Za-z0-9'’-]+)([^A-Za-z0-9]*)$/);
  if (!match) {
    return { prefixPunct: '', anchor: rawWord, tail: '', suffixPunct: '' };
  }

  const prefixPunct = match[1];
  const coreWord = match[2];
  const suffixPunct = match[3];

  let anchorLength = 1;
  const len = coreWord.length;

  if (len <= 1) {
    anchorLength = 1;
  } else if (len <= 3) {
    anchorLength = 1;
  } else if (len <= 5) {
    anchorLength = 2;
  } else if (len <= 7) {
    anchorLength = Math.ceil(len * 0.5);
  } else {
    anchorLength = Math.ceil(len * 0.45);
  }

  return {
    prefixPunct,
    anchor: coreWord.slice(0, anchorLength),
    tail: coreWord.slice(anchorLength),
    suffixPunct,
  };
}
