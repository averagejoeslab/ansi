/**
 * Color types and utilities for ANSI terminal colors
 */

/**
 * RGB color representation
 */
export interface RGB {
  r: number;
  g: number;
  b: number;
}

/**
 * HSL color representation
 */
export interface HSL {
  h: number;
  s: number;
  l: number;
}

/**
 * ANSI color types
 */
export type ANSIColorType = 'basic' | 'extended' | 'truecolor';

/**
 * Represents an ANSI color
 */
export interface ANSIColor {
  type: ANSIColorType;
  value: number | RGB;
}

/**
 * Basic ANSI colors (0-7 standard, 8-15 bright)
 */
export const BasicColors = {
  black: 0,
  red: 1,
  green: 2,
  yellow: 3,
  blue: 4,
  magenta: 5,
  cyan: 6,
  white: 7,
  brightBlack: 8,
  brightRed: 9,
  brightGreen: 10,
  brightYellow: 11,
  brightBlue: 12,
  brightMagenta: 13,
  brightCyan: 14,
  brightWhite: 15,
} as const;

/**
 * Parse a hex color string to RGB
 */
export function hexToRGB(hex: string): RGB {
  let h = hex.replace(/^#/, '');
  if (h.length === 3) {
    h = h
      .split('')
      .map((c) => c + c)
      .join('');
  }
  const num = parseInt(h, 16);
  return {
    r: (num >> 16) & 0xff,
    g: (num >> 8) & 0xff,
    b: num & 0xff,
  };
}

/**
 * Convert RGB to hex string
 */
export function rgbToHex(rgb: RGB): string {
  const r = rgb.r.toString(16).padStart(2, '0');
  const g = rgb.g.toString(16).padStart(2, '0');
  const b = rgb.b.toString(16).padStart(2, '0');
  return `#${r}${g}${b}`;
}

/**
 * Convert RGB to HSL
 */
export function rgbToHSL(rgb: RGB): HSL {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l };
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h: number;
  switch (max) {
    case r:
      h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      break;
    case g:
      h = ((b - r) / d + 2) / 6;
      break;
    default:
      h = ((r - g) / d + 4) / 6;
      break;
  }

  return { h, s, l };
}

/**
 * Convert HSL to RGB
 */
export function hslToRGB(hsl: HSL): RGB {
  const { h, s, l } = hsl;

  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }

  const hue2rgb = (p: number, q: number, t: number): number => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return {
    r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  };
}

/**
 * Convert RGB to 256-color palette index
 */
export function rgbTo256(rgb: RGB): number {
  const { r, g, b } = rgb;

  // Check for grayscale
  if (r === g && g === b) {
    if (r < 8) return 16;
    if (r > 248) return 231;
    return Math.round((r - 8) / 10) + 232;
  }

  // Convert to 6x6x6 color cube
  const rIdx = Math.round((r / 255) * 5);
  const gIdx = Math.round((g / 255) * 5);
  const bIdx = Math.round((b / 255) * 5);

  return 16 + 36 * rIdx + 6 * gIdx + bIdx;
}

/**
 * Convert 256-color palette index to RGB
 */
export function palette256ToRGB(index: number): RGB {
  if (index < 0 || index > 255) {
    throw new Error(`Invalid palette index: ${index}`);
  }

  // Standard colors (0-15)
  if (index < 16) {
    const standardColors: RGB[] = [
      { r: 0, g: 0, b: 0 }, // black
      { r: 128, g: 0, b: 0 }, // red
      { r: 0, g: 128, b: 0 }, // green
      { r: 128, g: 128, b: 0 }, // yellow
      { r: 0, g: 0, b: 128 }, // blue
      { r: 128, g: 0, b: 128 }, // magenta
      { r: 0, g: 128, b: 128 }, // cyan
      { r: 192, g: 192, b: 192 }, // white
      { r: 128, g: 128, b: 128 }, // bright black
      { r: 255, g: 0, b: 0 }, // bright red
      { r: 0, g: 255, b: 0 }, // bright green
      { r: 255, g: 255, b: 0 }, // bright yellow
      { r: 0, g: 0, b: 255 }, // bright blue
      { r: 255, g: 0, b: 255 }, // bright magenta
      { r: 0, g: 255, b: 255 }, // bright cyan
      { r: 255, g: 255, b: 255 }, // bright white
    ];
    return standardColors[index];
  }

  // 216-color cube (16-231)
  if (index < 232) {
    const n = index - 16;
    const b = (n % 6) * 51;
    const g = (Math.floor(n / 6) % 6) * 51;
    const r = Math.floor(n / 36) * 51;
    return { r, g, b };
  }

  // Grayscale (232-255)
  const gray = (index - 232) * 10 + 8;
  return { r: gray, g: gray, b: gray };
}

/**
 * Calculate the luminance of an RGB color
 */
export function luminance(rgb: RGB): number {
  const srgb = [rgb.r, rgb.g, rgb.b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

/**
 * Calculate contrast ratio between two colors (WCAG)
 */
export function contrastRatio(color1: RGB, color2: RGB): number {
  const l1 = luminance(color1);
  const l2 = luminance(color2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Determine if a color is "light" (high luminance)
 */
export function isLight(rgb: RGB): boolean {
  return luminance(rgb) > 0.5;
}

/**
 * Determine if a color is "dark" (low luminance)
 */
export function isDark(rgb: RGB): boolean {
  return !isLight(rgb);
}

/**
 * Blend two colors together
 */
export function blend(color1: RGB, color2: RGB, amount = 0.5): RGB {
  return {
    r: Math.round(color1.r + (color2.r - color1.r) * amount),
    g: Math.round(color1.g + (color2.g - color1.g) * amount),
    b: Math.round(color1.b + (color2.b - color1.b) * amount),
  };
}

/**
 * Lighten a color
 */
export function lighten(rgb: RGB, amount = 0.1): RGB {
  const hsl = rgbToHSL(rgb);
  hsl.l = Math.min(1, hsl.l + amount);
  return hslToRGB(hsl);
}

/**
 * Darken a color
 */
export function darken(rgb: RGB, amount = 0.1): RGB {
  const hsl = rgbToHSL(rgb);
  hsl.l = Math.max(0, hsl.l - amount);
  return hslToRGB(hsl);
}

/**
 * Saturate a color
 */
export function saturate(rgb: RGB, amount = 0.1): RGB {
  const hsl = rgbToHSL(rgb);
  hsl.s = Math.min(1, hsl.s + amount);
  return hslToRGB(hsl);
}

/**
 * Desaturate a color
 */
export function desaturate(rgb: RGB, amount = 0.1): RGB {
  const hsl = rgbToHSL(rgb);
  hsl.s = Math.max(0, hsl.s - amount);
  return hslToRGB(hsl);
}

/**
 * Get the complementary color
 */
export function complement(rgb: RGB): RGB {
  const hsl = rgbToHSL(rgb);
  hsl.h = (hsl.h + 0.5) % 1;
  return hslToRGB(hsl);
}
