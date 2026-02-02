/**
 * String width calculation with ANSI escape sequence handling
 */

import { ESC } from './constants';

// Parser states
const enum State {
  Ground = 0,
  Escape = 1,
  CsiEntry = 2,
  CsiParam = 3,
  CsiIntermediate = 4,
  OscString = 5,
  DcsEntry = 6,
  DcsPassthrough = 7,
  SosPmApcString = 8,
}

/**
 * Check if a byte is a CSI parameter byte (0x30-0x3F)
 */
function isCsiParam(b: number): boolean {
  return b >= 0x30 && b <= 0x3f;
}

/**
 * Check if a byte is a CSI intermediate byte (0x20-0x2F)
 */
function isCsiIntermediate(b: number): boolean {
  return b >= 0x20 && b <= 0x2f;
}

/**
 * Check if a byte is a CSI final byte (0x40-0x7E)
 */
function isCsiFinal(b: number): boolean {
  return b >= 0x40 && b <= 0x7e;
}

/**
 * Get the width of a Unicode code point
 */
function codePointWidth(cp: number): number {
  // Control characters
  if (cp < 0x20 || (cp >= 0x7f && cp < 0xa0)) {
    return 0;
  }

  // ASCII printable (fast path)
  if (cp >= 0x20 && cp <= 0x7e) {
    return 1;
  }

  // Wide characters (East Asian Width)
  // CJK ranges
  if (
    (cp >= 0x1100 && cp <= 0x115f) || // Hangul Jamo
    (cp >= 0x2e80 && cp <= 0x9fff) || // CJK
    (cp >= 0xac00 && cp <= 0xd7a3) || // Hangul Syllables
    (cp >= 0xf900 && cp <= 0xfaff) || // CJK Compatibility Ideographs
    (cp >= 0xfe10 && cp <= 0xfe1f) || // Vertical forms
    (cp >= 0xfe30 && cp <= 0xfe6f) || // CJK Compatibility Forms
    (cp >= 0xff00 && cp <= 0xff60) || // Fullwidth Forms
    (cp >= 0xffe0 && cp <= 0xffe6) || // Fullwidth Forms
    (cp >= 0x20000 && cp <= 0x2fffd) || // CJK Extension B-F
    (cp >= 0x30000 && cp <= 0x3fffd) // CJK Extension G
  ) {
    return 2;
  }

  // Emoji modifiers and ZWJ
  if (
    cp === 0x200d || // ZWJ
    (cp >= 0xfe00 && cp <= 0xfe0f) || // Variation selectors
    (cp >= 0x1f3fb && cp <= 0x1f3ff) // Skin tone modifiers
  ) {
    return 0;
  }

  // Common emoji ranges (typically displayed as wide)
  if (
    (cp >= 0x1f300 && cp <= 0x1f9ff) || // Misc Symbols and Pictographs, Emoticons, etc.
    (cp >= 0x1fa00 && cp <= 0x1faff) || // Chess, symbols, etc.
    (cp >= 0x2600 && cp <= 0x26ff) || // Misc symbols
    (cp >= 0x2700 && cp <= 0x27bf) || // Dingbats
    (cp >= 0x231a && cp <= 0x23ff) // Misc technical
  ) {
    return 2;
  }

  // Default width
  return 1;
}

/**
 * Strip ANSI escape codes from a string
 */
export function strip(s: string): string {
  if (!s.includes(ESC) && !s.includes('\x9b')) {
    return s;
  }

  let result = '';
  let state = State.Ground;
  let i = 0;

  while (i < s.length) {
    const c = s.charCodeAt(i);

    switch (state) {
      case State.Ground:
        if (c === 0x1b) {
          state = State.Escape;
        } else if (c === 0x9b) {
          // C1 CSI
          state = State.CsiEntry;
        } else if (c === 0x9d) {
          // C1 OSC
          state = State.OscString;
        } else if (c === 0x90) {
          // C1 DCS
          state = State.DcsEntry;
        } else if (c === 0x98 || c === 0x9e || c === 0x9f) {
          // C1 SOS, PM, APC
          state = State.SosPmApcString;
        } else {
          result += s[i];
        }
        break;

      case State.Escape:
        if (c === 0x5b) {
          // [
          state = State.CsiEntry;
        } else if (c === 0x5d) {
          // ]
          state = State.OscString;
        } else if (c === 0x50) {
          // P
          state = State.DcsEntry;
        } else if (c === 0x58 || c === 0x5e || c === 0x5f) {
          // X, ^, _
          state = State.SosPmApcString;
        } else if (c >= 0x40 && c <= 0x5f) {
          // Other ESC sequences (single char)
          state = State.Ground;
        } else if (c >= 0x60 && c <= 0x7e) {
          // ESC Fe sequences
          state = State.Ground;
        } else {
          // Not a valid escape sequence, output ESC and char
          result += ESC + s[i];
          state = State.Ground;
        }
        break;

      case State.CsiEntry:
        if (isCsiParam(c)) {
          state = State.CsiParam;
        } else if (isCsiIntermediate(c)) {
          state = State.CsiIntermediate;
        } else if (isCsiFinal(c)) {
          state = State.Ground;
        }
        break;

      case State.CsiParam:
        if (isCsiIntermediate(c)) {
          state = State.CsiIntermediate;
        } else if (isCsiFinal(c)) {
          state = State.Ground;
        }
        // Stay in CsiParam for param bytes
        break;

      case State.CsiIntermediate:
        if (isCsiFinal(c)) {
          state = State.Ground;
        }
        // Stay in CsiIntermediate for intermediate bytes
        break;

      case State.OscString:
        if (c === 0x07 || c === 0x9c) {
          // BEL or ST
          state = State.Ground;
        } else if (c === 0x1b) {
          // Check for ESC \
          if (i + 1 < s.length && s.charCodeAt(i + 1) === 0x5c) {
            i++; // Skip the backslash
            state = State.Ground;
          }
        }
        break;

      case State.DcsEntry:
        if (c === 0x9c) {
          state = State.Ground;
        } else if (c === 0x1b) {
          if (i + 1 < s.length && s.charCodeAt(i + 1) === 0x5c) {
            i++;
            state = State.Ground;
          }
        } else {
          state = State.DcsPassthrough;
        }
        break;

      case State.DcsPassthrough:
        if (c === 0x9c) {
          state = State.Ground;
        } else if (c === 0x1b) {
          if (i + 1 < s.length && s.charCodeAt(i + 1) === 0x5c) {
            i++;
            state = State.Ground;
          }
        }
        break;

      case State.SosPmApcString:
        if (c === 0x9c) {
          state = State.Ground;
        } else if (c === 0x1b) {
          if (i + 1 < s.length && s.charCodeAt(i + 1) === 0x5c) {
            i++;
            state = State.Ground;
          }
        }
        break;
    }

    i++;
  }

  return result;
}

/**
 * Calculate the display width of a string, ignoring ANSI escape codes
 * Handles wide characters (East Asian) and emoji
 */
export function stringWidth(s: string): number {
  if (s === '') return 0;

  // Strip ANSI codes first
  const stripped = strip(s);

  let width = 0;

  // Iterate through code points
  for (const char of stripped) {
    const cp = char.codePointAt(0);
    if (cp !== undefined) {
      width += codePointWidth(cp);
    }
  }

  return width;
}

/**
 * Truncate a string to a maximum display width, ignoring ANSI codes
 * Preserves ANSI escape codes in output
 */
export function truncate(s: string, maxWidth: number): string {
  if (maxWidth <= 0) return '';
  if (stringWidth(s) <= maxWidth) return s;

  let result = '';
  let currentWidth = 0;
  let state = State.Ground;
  let escapeBuffer = '';
  let i = 0;

  while (i < s.length && currentWidth < maxWidth) {
    const c = s.charCodeAt(i);

    // Handle escape sequences - always include them
    if (state !== State.Ground) {
      escapeBuffer += s[i];

      if (state === State.Escape) {
        if (c === 0x5b) {
          state = State.CsiEntry;
        } else if (c === 0x5d) {
          state = State.OscString;
        } else {
          result += escapeBuffer;
          escapeBuffer = '';
          state = State.Ground;
        }
      } else if (state === State.CsiEntry || state === State.CsiParam) {
        if (isCsiParam(c)) {
          state = State.CsiParam;
        } else if (isCsiIntermediate(c)) {
          state = State.CsiIntermediate;
        } else if (isCsiFinal(c)) {
          result += escapeBuffer;
          escapeBuffer = '';
          state = State.Ground;
        }
      } else if (state === State.CsiIntermediate) {
        if (isCsiFinal(c)) {
          result += escapeBuffer;
          escapeBuffer = '';
          state = State.Ground;
        }
      } else if (state === State.OscString) {
        if (c === 0x07 || c === 0x9c) {
          result += escapeBuffer;
          escapeBuffer = '';
          state = State.Ground;
        } else if (c === 0x1b && i + 1 < s.length && s.charCodeAt(i + 1) === 0x5c) {
          escapeBuffer += s[++i];
          result += escapeBuffer;
          escapeBuffer = '';
          state = State.Ground;
        }
      }

      i++;
      continue;
    }

    // Start of escape sequence
    if (c === 0x1b) {
      escapeBuffer = s[i];
      state = State.Escape;
      i++;
      continue;
    }

    if (c === 0x9b) {
      escapeBuffer = s[i];
      state = State.CsiEntry;
      i++;
      continue;
    }

    // Regular character - check width
    const char = s[i];
    const cp = char.codePointAt(0);
    if (cp !== undefined) {
      const w = codePointWidth(cp);
      if (currentWidth + w > maxWidth) {
        break;
      }
      result += char;
      currentWidth += w;
    }

    i++;
  }

  return result;
}

/**
 * Pad a string to a minimum display width on the left
 */
export function padLeft(s: string, width: number, char = ' '): string {
  const currentWidth = stringWidth(s);
  if (currentWidth >= width) return s;
  const padWidth = width - currentWidth;
  return char.repeat(padWidth) + s;
}

/**
 * Pad a string to a minimum display width on the right
 */
export function padRight(s: string, width: number, char = ' '): string {
  const currentWidth = stringWidth(s);
  if (currentWidth >= width) return s;
  const padWidth = width - currentWidth;
  return s + char.repeat(padWidth);
}

/**
 * Center a string within a given width
 */
export function center(s: string, width: number, char = ' '): string {
  const currentWidth = stringWidth(s);
  if (currentWidth >= width) return s;
  const totalPad = width - currentWidth;
  const leftPad = Math.floor(totalPad / 2);
  const rightPad = totalPad - leftPad;
  return char.repeat(leftPad) + s + char.repeat(rightPad);
}
