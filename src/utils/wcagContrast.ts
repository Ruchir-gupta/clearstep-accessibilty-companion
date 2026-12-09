/**
 * WCAG 2.2 Mathematical Relative Luminance & Contrast Ratio Engine
 */

export interface ContrastAuditResult {
  fgColor: string;
  bgColor: string;
  ratio: number;
  ratioFormatted: string;
  passesAALarge: boolean;
  passesAANormal: boolean;
  passesAAALarge: boolean;
  passesAAANormal: boolean;
}

/**
 * Parses hex or rgb/rgba string into [r, g, b] in range [0, 255]
 */
export function parseColorToRgb(colorStr: string): [number, number, number] {
  const clean = colorStr.trim().toLowerCase();

  // Hex format (#rgb or #rrggbb)
  if (clean.startsWith('#')) {
    const hex = clean.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length >= 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
  }

  // rgb(...) format
  const rgbMatch = clean.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (rgbMatch) {
    return [
      parseInt(rgbMatch[1], 10),
      parseInt(rgbMatch[2], 10),
      parseInt(rgbMatch[3], 10),
    ];
  }

  // Fallback black
  return [0, 0, 0];
}

/**
 * Computes WCAG 2.2 relative luminance L from RGB
 */
export function calculateRelativeLuminance(r: number, g: number, b: number): number {
  const srgb = [r / 255, g / 255, b / 255];
  const linear = srgb.map((val) => {
    return val <= 0.04045 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

/**
 * Computes exact contrast ratio (L1 + 0.05) / (L2 + 0.05)
 */
export function calculateContrastRatio(color1: string, color2: string): ContrastAuditResult {
  const [r1, g1, b1] = parseColorToRgb(color1);
  const [r2, g2, b2] = parseColorToRgb(color2);

  const l1 = calculateRelativeLuminance(r1, g1, b1);
  const l2 = calculateRelativeLuminance(r2, g2, b2);

  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  const ratio = (lighter + 0.05) / (darker + 0.05);
  const roundedRatio = Math.round(ratio * 100) / 100;

  return {
    fgColor: color1,
    bgColor: color2,
    ratio: roundedRatio,
    ratioFormatted: `${roundedRatio.toFixed(1)}:1`,
    passesAALarge: roundedRatio >= 3.0,
    passesAANormal: roundedRatio >= 4.5,
    passesAAALarge: roundedRatio >= 4.5,
    passesAAANormal: roundedRatio >= 7.0,
  };
}
