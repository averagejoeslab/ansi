/**
 * ANSI screen control sequences
 */

import { ESC, CSI, DCS, ST } from './constants';

// EraseDisplay constants
export const EraseScreenBelow = `${CSI}J`;
export const EraseScreenAbove = `${CSI}1J`;
export const EraseEntireScreen = `${CSI}2J`;
export const EraseEntireDisplay = `${CSI}3J`;

/**
 * Erase Display (ED)
 * Clears the display or parts of the display.
 *
 * Possible values:
 * 0: Clear from cursor to end of screen (default)
 * 1: Clear from cursor to beginning of the screen
 * 2: Clear entire screen
 * 3: Clear entire display including scrollback buffer (xterm)
 *
 * CSI Pn J
 */
export function EraseDisplay(n = 0): string {
  if (n <= 0) return EraseScreenBelow;
  return `${CSI}${n}J`;
}

/**
 * Alias for EraseDisplay
 */
export const ED = EraseDisplay;

// EraseLine constants
export const EraseLineRight = `${CSI}K`;
export const EraseLineLeft = `${CSI}1K`;
export const EraseEntireLine = `${CSI}2K`;

/**
 * Erase Line (EL)
 * Clears the current line or parts of the line.
 * Cursor position is not affected.
 *
 * Possible values:
 * 0: Clear from cursor to end of line (default)
 * 1: Clear from cursor to beginning of the line
 * 2: Clear entire line
 *
 * CSI Pn K
 */
export function EraseLine(n = 0): string {
  if (n <= 0) return EraseLineRight;
  return `${CSI}${n}K`;
}

/**
 * Alias for EraseLine
 */
export const EL = EraseLine;

/**
 * Scroll Up (SU)
 * Scrolls the screen up n lines. New lines are added at the bottom.
 * Default is 1.
 *
 * CSI Pn S
 */
export function ScrollUp(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}S`;
}

/**
 * Alias for ScrollUp
 */
export const SU = ScrollUp;

/**
 * Alias for ScrollUp
 */
export const PanDown = ScrollUp;

/**
 * Scroll Down (SD)
 * Scrolls the screen down n lines. New lines are added at the top.
 * Default is 1.
 *
 * CSI Pn T
 */
export function ScrollDown(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}T`;
}

/**
 * Alias for ScrollDown
 */
export const SD = ScrollDown;

/**
 * Alias for ScrollDown
 */
export const PanUp = ScrollDown;

/**
 * Insert Line (IL)
 * Inserts n blank lines at the current cursor position.
 * Existing lines are moved down.
 * Default is 1.
 *
 * CSI Pn L
 */
export function InsertLine(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}L`;
}

/**
 * Alias for InsertLine
 */
export const IL = InsertLine;

/**
 * Delete Line (DL)
 * Deletes n lines at the current cursor position.
 * Existing lines are moved up.
 * Default is 1.
 *
 * CSI Pn M
 */
export function DeleteLine(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}M`;
}

/**
 * Alias for DeleteLine
 */
export const DL = DeleteLine;

/**
 * Insert Character (ICH)
 * Inserts n blank characters at the current cursor position.
 * Existing characters move to the right.
 * Default is 1.
 *
 * CSI Pn @
 */
export function InsertCharacter(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}@`;
}

/**
 * Alias for InsertCharacter
 */
export const ICH = InsertCharacter;

/**
 * Delete Character (DCH)
 * Deletes n characters at the current cursor position.
 * Remaining characters move to the left.
 * Default is 1.
 *
 * CSI Pn P
 */
export function DeleteCharacter(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}P`;
}

/**
 * Alias for DeleteCharacter
 */
export const DCH = DeleteCharacter;

/**
 * Erase Character (ECH)
 * Erases n characters starting at the current cursor position.
 * Does not move cursor.
 * Default is 1.
 *
 * CSI Pn X
 */
export function EraseCharacter(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}X`;
}

/**
 * Alias for EraseCharacter
 */
export const ECH = EraseCharacter;

/**
 * Repeat Previous Character (REP)
 * Repeats the previous character n times.
 * Default is 1.
 *
 * CSI Pn b
 */
export function RepeatPreviousCharacter(n = 1): string {
  if (n <= 0) return '';
  return `${CSI}${n > 1 ? n : ''}b`;
}

/**
 * Alias for RepeatPreviousCharacter
 */
export const REP = RepeatPreviousCharacter;

/**
 * Set Top and Bottom Margins (DECSTBM)
 * Sets the top and bottom margins for the scrolling region.
 * Default is the entire screen.
 *
 * CSI Pt ; Pb r
 */
export function SetTopBottomMargins(top = 0, bottom = 0): string {
  const t = top > 0 ? String(top) : '';
  const b = bottom > 0 ? String(bottom) : '';
  return `${CSI}${t};${b}r`;
}

/**
 * Alias for SetTopBottomMargins
 */
export const DECSTBM = SetTopBottomMargins;

/**
 * Set Left and Right Margins (DECSLRM)
 * Sets the left and right margins for the scrolling region.
 * Default is the entire screen width.
 *
 * CSI Pl ; Pr s
 */
export function SetLeftRightMargins(left = 0, right = 0): string {
  const l = left > 0 ? String(left) : '';
  const r = right > 0 ? String(right) : '';
  return `${CSI}${l};${r}s`;
}

/**
 * Alias for SetLeftRightMargins
 */
export const DECSLRM = SetLeftRightMargins;

/**
 * Set Tab Stops Every 8 Columns (DECST8C)
 *
 * CSI ? 5 W
 */
export const SetTabEvery8Columns = `${CSI}?5W`;
export const DECST8C = SetTabEvery8Columns;

/**
 * Horizontal Tab Set (HTS)
 * Sets a horizontal tab stop at the current cursor column.
 *
 * ESC H
 */
export const HorizontalTabSet = `${ESC}H`;
export const HTS = HorizontalTabSet;

/**
 * Tab Clear (TBC)
 * Clears tab stops.
 *
 * Possible values:
 * 0: Clear tab stop at current column (default)
 * 3: Clear all tab stops
 *
 * CSI Pn g
 */
export function TabClear(n = 0): string {
  if (n <= 0) return `${CSI}g`;
  return `${CSI}${n}g`;
}

/**
 * Alias for TabClear
 */
export const TBC = TabClear;

/**
 * Request Presentation State Report (DECRQPSR)
 *
 * Possible values:
 * 0: Error, request ignored
 * 1: Cursor information report (DECCIR)
 * 2: Tab stop report (DECTABSR)
 *
 * CSI Ps $ w
 */
export function RequestPresentationStateReport(n = 0): string {
  if (n <= 0) return `${CSI}$w`;
  return `${CSI}${n}$w`;
}

/**
 * Alias for RequestPresentationStateReport
 */
export const DECRQPSR = RequestPresentationStateReport;

/**
 * Tab Stop Report (DECTABSR)
 * Response to tab stop report request.
 *
 * DCS 2 $ u D ... D ST
 */
export function TabStopReport(...stops: number[]): string {
  const s = stops.map(String).join('/');
  return `${DCS}2$u${s}${ST}`;
}

/**
 * Alias for TabStopReport
 */
export const DECTABSR = TabStopReport;

/**
 * Cursor Information Report (DECCIR)
 * Response to cursor information report request.
 *
 * DCS 1 $ u D ... D ST
 */
export function CursorInformationReport(...values: number[]): string {
  const s = values.map(String).join(';');
  return `${DCS}1$u${s}${ST}`;
}

/**
 * Alias for CursorInformationReport
 */
export const DECCIR = CursorInformationReport;

// Alternative screen buffer
export const EnableAlternateBuffer = `${CSI}?1049h`;
export const DisableAlternateBuffer = `${CSI}?1049l`;

// Line wrapping
export const EnableLineWrap = `${CSI}?7h`;
export const DisableLineWrap = `${CSI}?7l`;

// Bracketed paste mode
export const EnableBracketedPaste = `${CSI}?2004h`;
export const DisableBracketedPaste = `${CSI}?2004l`;

// Mouse tracking
export const EnableMouseTracking = `${CSI}?1000h`;
export const DisableMouseTracking = `${CSI}?1000l`;
export const EnableMouseHilite = `${CSI}?1001h`;
export const DisableMouseHilite = `${CSI}?1001l`;
export const EnableMouseCellMotion = `${CSI}?1002h`;
export const DisableMouseCellMotion = `${CSI}?1002l`;
export const EnableMouseAllMotion = `${CSI}?1003h`;
export const DisableMouseAllMotion = `${CSI}?1003l`;
export const EnableMouseSGRExtended = `${CSI}?1006h`;
export const DisableMouseSGRExtended = `${CSI}?1006l`;

// Focus events
export const EnableFocusEvents = `${CSI}?1004h`;
export const DisableFocusEvents = `${CSI}?1004l`;
