/**
 * ANSI cursor control sequences
 */

import { ESC, CSI } from './constants';

/**
 * Save cursor position (DECSC)
 */
export const SaveCursor = `${ESC}7`;

/**
 * Restore cursor position (DECRC)
 */
export const RestoreCursor = `${ESC}8`;

/**
 * Request cursor position report (CPR)
 * Response: CSI Pl ; Pc R
 */
export const RequestCursorPosition = `${CSI}6n`;

/**
 * Hide cursor (DECTCEM)
 */
export const HideCursor = `${CSI}?25l`;

/**
 * Show cursor (DECTCEM)
 */
export const ShowCursor = `${CSI}?25h`;

/**
 * Move cursor up n lines (CUU)
 * Default is 1.
 *
 * CSI Pn A
 */
export function CursorUp(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}A`;
}

/**
 * Alias for CursorUp
 */
export const CUU = CursorUp;

/**
 * Move cursor down n lines (CUD)
 * Default is 1.
 *
 * CSI Pn B
 */
export function CursorDown(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}B`;
}

/**
 * Alias for CursorDown
 */
export const CUD = CursorDown;

/**
 * Move cursor right n columns (CUF)
 * Default is 1.
 *
 * CSI Pn C
 */
export function CursorRight(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}C`;
}

/**
 * Alias for CursorRight
 */
export const CUF = CursorRight;

/**
 * Move cursor left n columns (CUB)
 * Default is 1.
 *
 * CSI Pn D
 */
export function CursorLeft(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}D`;
}

/**
 * Alias for CursorLeft
 */
export const CUB = CursorLeft;

/**
 * Move cursor to beginning of line n lines down (CNL)
 * Default is 1.
 *
 * CSI Pn E
 */
export function CursorNextLine(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}E`;
}

/**
 * Alias for CursorNextLine
 */
export const CNL = CursorNextLine;

/**
 * Move cursor to beginning of line n lines up (CPL)
 * Default is 1.
 *
 * CSI Pn F
 */
export function CursorPreviousLine(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}F`;
}

/**
 * Alias for CursorPreviousLine
 */
export const CPL = CursorPreviousLine;

/**
 * Move cursor to column n (CHA)
 * Default is 1.
 *
 * CSI Pn G
 */
export function CursorHorizontalAbsolute(n = 1): string {
  if (n <= 0) n = 1;
  return `${CSI}${n > 1 ? n : ''}G`;
}

/**
 * Alias for CursorHorizontalAbsolute
 */
export const CHA = CursorHorizontalAbsolute;

/**
 * Move cursor to row;column (CUP)
 * Default is 1;1.
 *
 * CSI Pl ; Pc H
 */
export function CursorPosition(row = 1, col = 1): string {
  if (row <= 0) row = 1;
  if (col <= 0) col = 1;
  const r = row > 1 ? String(row) : '';
  const c = col > 1 ? String(col) : '';
  if (r === '' && c === '') return `${CSI}H`;
  return `${CSI}${r};${c}H`;
}

/**
 * Alias for CursorPosition
 */
export const CUP = CursorPosition;

/**
 * Move to home position (1;1)
 */
export const CursorHome = `${CSI}H`;

/**
 * Move cursor to row;column (HVP)
 * Same as CUP but using different final character.
 * Default is 1;1.
 *
 * CSI Pl ; Pc f
 */
export function HorizontalVerticalPosition(row = 1, col = 1): string {
  if (row <= 0) row = 1;
  if (col <= 0) col = 1;
  const r = row > 1 ? String(row) : '';
  const c = col > 1 ? String(col) : '';
  if (r === '' && c === '') return `${CSI}f`;
  return `${CSI}${r};${c}f`;
}

/**
 * Alias for HorizontalVerticalPosition
 */
export const HVP = HorizontalVerticalPosition;

/**
 * Move cursor to row n (VPA)
 * Default is 1.
 *
 * CSI Pn d
 */
export function CursorVerticalAbsolute(n = 1): string {
  if (n <= 0) n = 1;
  return `${CSI}${n > 1 ? n : ''}d`;
}

/**
 * Alias for CursorVerticalAbsolute
 */
export const VPA = CursorVerticalAbsolute;

/**
 * Horizontal Tab (HT)
 * Move cursor to next tab stop.
 */
export const HorizontalTab = '\x09';

/**
 * Cursor Forward Tabulation (CHT)
 * Move cursor to next n tab stops.
 * Default is 1.
 *
 * CSI Pn I
 */
export function CursorForwardTab(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}I`;
}

/**
 * Alias for CursorForwardTab
 */
export const CHT = CursorForwardTab;

/**
 * Cursor Backward Tabulation (CBT)
 * Move cursor to previous n tab stops.
 * Default is 1.
 *
 * CSI Pn Z
 */
export function CursorBackwardTab(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}Z`;
}

/**
 * Alias for CursorBackwardTab
 */
export const CBT = CursorBackwardTab;

// Cursor style constants
export const CursorStyleDefault = 0;
export const CursorStyleBlinkingBlock = 1;
export const CursorStyleSteadyBlock = 2;
export const CursorStyleBlinkingUnderline = 3;
export const CursorStyleSteadyUnderline = 4;
export const CursorStyleBlinkingBar = 5;
export const CursorStyleSteadyBar = 6;

/**
 * Set cursor style (DECSCUSR)
 *
 * Possible values:
 * 0: Default cursor shape configured by the user
 * 1: Blinking block
 * 2: Steady block
 * 3: Blinking underline
 * 4: Steady underline
 * 5: Blinking bar (xterm)
 * 6: Steady bar (xterm)
 *
 * CSI Ps SP q
 */
export function SetCursorStyle(style: number): string {
  if (style < 0) style = 0;
  return `${CSI}${style > 0 ? style : ''} q`;
}

/**
 * Alias for SetCursorStyle
 */
export const DECSCUSR = SetCursorStyle;
