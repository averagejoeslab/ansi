/**
 * Operating System Commands (OSC) sequences
 */

import { OSC, ST, BEL } from './constants';

/**
 * Set window title (OSC 0 or OSC 2)
 *
 * OSC 0 ; title ST   - Set icon name and window title
 * OSC 2 ; title ST   - Set window title only
 */
export function SetWindowTitle(title: string): string {
  return `${OSC}2;${title}${ST}`;
}

/**
 * Set icon name and window title
 */
export function SetIconNameAndTitle(title: string): string {
  return `${OSC}0;${title}${ST}`;
}

/**
 * Set icon name only
 */
export function SetIconName(name: string): string {
  return `${OSC}1;${name}${ST}`;
}

/**
 * Request window title report
 * Response: OSC l title ST
 */
export const RequestWindowTitle = `${OSC}21t`;

/**
 * Hyperlink (OSC 8)
 *
 * OSC 8 ; params ; uri ST text OSC 8 ; ; ST
 */
export function Hyperlink(uri: string, text: string, params: Record<string, string> = {}): string {
  const paramStr = Object.entries(params)
    .map(([k, v]) => `${k}=${v}`)
    .join(':');
  return `${OSC}8;${paramStr};${uri}${ST}${text}${OSC}8;;${ST}`;
}

/**
 * Start a hyperlink (use with EndHyperlink)
 */
export function StartHyperlink(uri: string, params: Record<string, string> = {}): string {
  const paramStr = Object.entries(params)
    .map(([k, v]) => `${k}=${v}`)
    .join(':');
  return `${OSC}8;${paramStr};${uri}${ST}`;
}

/**
 * End a hyperlink
 */
export const EndHyperlink = `${OSC}8;;${ST}`;

/**
 * Clipboard operations (OSC 52)
 *
 * The selection parameter can be:
 * - c: clipboard
 * - p: primary
 * - s: secondary
 * - 0-7: cut buffers
 */
export function SetClipboard(data: string, selection = 'c'): string {
  const encoded = Buffer.from(data).toString('base64');
  return `${OSC}52;${selection};${encoded}${ST}`;
}

/**
 * Request clipboard contents
 */
export function RequestClipboard(selection = 'c'): string {
  return `${OSC}52;${selection};?${ST}`;
}

/**
 * Clear clipboard
 */
export function ClearClipboard(selection = 'c'): string {
  return `${OSC}52;${selection};!${ST}`;
}

/**
 * Desktop notification (OSC 9 - iTerm2 style)
 */
export function Notification(message: string): string {
  return `${OSC}9;${message}${ST}`;
}

/**
 * Desktop notification with title (OSC 777 - rxvt-unicode style)
 */
export function NotificationWithTitle(title: string, message: string): string {
  return `${OSC}777;notify;${title};${message}${ST}`;
}

/**
 * Set current working directory (OSC 7)
 * Used by shells to report the current working directory to the terminal
 */
export function SetCurrentWorkingDirectory(uri: string): string {
  return `${OSC}7;${uri}${ST}`;
}

/**
 * Request terminal color palette entry (OSC 4)
 */
export function RequestColorPalette(index: number): string {
  return `${OSC}4;${index};?${ST}`;
}

/**
 * Set terminal color palette entry
 * Color format: #RRGGBB or rgb:RR/GG/BB
 */
export function SetColorPalette(index: number, color: string): string {
  return `${OSC}4;${index};${color}${ST}`;
}

/**
 * Reset terminal color palette entry
 */
export function ResetColorPalette(index: number): string {
  return `${OSC}104;${index}${ST}`;
}

/**
 * Reset all color palette entries
 */
export const ResetAllColors = `${OSC}104${ST}`;

/**
 * Set foreground color (OSC 10)
 */
export function SetForegroundColor(color: string): string {
  return `${OSC}10;${color}${ST}`;
}

/**
 * Request foreground color
 */
export const RequestForegroundColor = `${OSC}10;?${ST}`;

/**
 * Set background color (OSC 11)
 */
export function SetBackgroundColor(color: string): string {
  return `${OSC}11;${color}${ST}`;
}

/**
 * Request background color
 */
export const RequestBackgroundColor = `${OSC}11;?${ST}`;

/**
 * Set cursor color (OSC 12)
 */
export function SetCursorColor(color: string): string {
  return `${OSC}12;${color}${ST}`;
}

/**
 * Request cursor color
 */
export const RequestCursorColor = `${OSC}12;?${ST}`;

/**
 * Reset foreground color
 */
export const ResetForegroundColor = `${OSC}110${ST}`;

/**
 * Reset background color
 */
export const ResetBackgroundColor = `${OSC}111${ST}`;

/**
 * Reset cursor color
 */
export const ResetCursorColor = `${OSC}112${ST}`;
