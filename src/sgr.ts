/**
 * ANSI SGR (Select Graphic Rendition) attributes
 */

import { CSI } from './constants';

// Text style attributes
export const AttrReset = 0;
export const AttrBold = 1;
export const AttrFaint = 2;
export const AttrItalic = 3;
export const AttrUnderline = 4;
export const AttrBlink = 5;
export const AttrRapidBlink = 6;
export const AttrReverse = 7;
export const AttrConceal = 8;
export const AttrStrikethrough = 9;

// Reset specific attributes
export const AttrNormalIntensity = 22;
export const AttrNoItalic = 23;
export const AttrNoUnderline = 24;
export const AttrNoBlink = 25;
export const AttrNoReverse = 27;
export const AttrNoConceal = 28;
export const AttrNoStrikethrough = 29;

// Underline styles (SGR 4:x)
export const UnderlineStyleNone = 0;
export const UnderlineStyleSingle = 1;
export const UnderlineStyleDouble = 2;
export const UnderlineStyleCurly = 3;
export const UnderlineStyleDotted = 4;
export const UnderlineStyleDashed = 5;

// Foreground colors (30-37)
export const AttrBlackForeground = 30;
export const AttrRedForeground = 31;
export const AttrGreenForeground = 32;
export const AttrYellowForeground = 33;
export const AttrBlueForeground = 34;
export const AttrMagentaForeground = 35;
export const AttrCyanForeground = 36;
export const AttrWhiteForeground = 37;
export const AttrExtendedForeground = 38;
export const AttrDefaultForeground = 39;

// Background colors (40-47)
export const AttrBlackBackground = 40;
export const AttrRedBackground = 41;
export const AttrGreenBackground = 42;
export const AttrYellowBackground = 43;
export const AttrBlueBackground = 44;
export const AttrMagentaBackground = 45;
export const AttrCyanBackground = 46;
export const AttrWhiteBackground = 47;
export const AttrExtendedBackground = 48;
export const AttrDefaultBackground = 49;

// Underline color
export const AttrExtendedUnderlineColor = 58;
export const AttrDefaultUnderlineColor = 59;

// Bright foreground colors (90-97)
export const AttrBrightBlackForeground = 90;
export const AttrBrightRedForeground = 91;
export const AttrBrightGreenForeground = 92;
export const AttrBrightYellowForeground = 93;
export const AttrBrightBlueForeground = 94;
export const AttrBrightMagentaForeground = 95;
export const AttrBrightCyanForeground = 96;
export const AttrBrightWhiteForeground = 97;

// Bright background colors (100-107)
export const AttrBrightBlackBackground = 100;
export const AttrBrightRedBackground = 101;
export const AttrBrightGreenBackground = 102;
export const AttrBrightYellowBackground = 103;
export const AttrBrightBlueBackground = 104;
export const AttrBrightMagentaBackground = 105;
export const AttrBrightCyanBackground = 106;
export const AttrBrightWhiteBackground = 107;

// Pre-built escape sequences
export const ResetStyle = `${CSI}m`;

export const Bold = `${CSI}1m`;
export const Faint = `${CSI}2m`;
export const Italic = `${CSI}3m`;
export const Underline = `${CSI}4m`;
export const Blink = `${CSI}5m`;
export const RapidBlink = `${CSI}6m`;
export const Reverse = `${CSI}7m`;
export const Conceal = `${CSI}8m`;
export const Strikethrough = `${CSI}9m`;

export const NoBold = `${CSI}22m`;
export const NoFaint = `${CSI}22m`;
export const NoItalic = `${CSI}23m`;
export const NoUnderline = `${CSI}24m`;
export const NoBlink = `${CSI}25m`;
export const NoReverse = `${CSI}27m`;
export const NoConceal = `${CSI}28m`;
export const NoStrikethrough = `${CSI}29m`;

// Standard foreground colors
export const BlackForeground = `${CSI}30m`;
export const RedForeground = `${CSI}31m`;
export const GreenForeground = `${CSI}32m`;
export const YellowForeground = `${CSI}33m`;
export const BlueForeground = `${CSI}34m`;
export const MagentaForeground = `${CSI}35m`;
export const CyanForeground = `${CSI}36m`;
export const WhiteForeground = `${CSI}37m`;
export const DefaultForeground = `${CSI}39m`;

// Standard background colors
export const BlackBackground = `${CSI}40m`;
export const RedBackground = `${CSI}41m`;
export const GreenBackground = `${CSI}42m`;
export const YellowBackground = `${CSI}43m`;
export const BlueBackground = `${CSI}44m`;
export const MagentaBackground = `${CSI}45m`;
export const CyanBackground = `${CSI}46m`;
export const WhiteBackground = `${CSI}47m`;
export const DefaultBackground = `${CSI}49m`;

// Bright foreground colors
export const BrightBlackForeground = `${CSI}90m`;
export const BrightRedForeground = `${CSI}91m`;
export const BrightGreenForeground = `${CSI}92m`;
export const BrightYellowForeground = `${CSI}93m`;
export const BrightBlueForeground = `${CSI}94m`;
export const BrightMagentaForeground = `${CSI}95m`;
export const BrightCyanForeground = `${CSI}96m`;
export const BrightWhiteForeground = `${CSI}97m`;

// Bright background colors
export const BrightBlackBackground = `${CSI}100m`;
export const BrightRedBackground = `${CSI}101m`;
export const BrightGreenBackground = `${CSI}102m`;
export const BrightYellowBackground = `${CSI}103m`;
export const BrightBlueBackground = `${CSI}104m`;
export const BrightMagentaBackground = `${CSI}105m`;
export const BrightCyanBackground = `${CSI}106m`;
export const BrightWhiteBackground = `${CSI}107m`;

/**
 * Select Graphic Rendition (SGR)
 * Sets display attributes.
 *
 * CSI Ps ; Ps ... m
 */
export function SGR(...attrs: number[]): string {
  if (attrs.length === 0) return ResetStyle;
  return `${CSI}${attrs.join(';')}m`;
}

/**
 * Create a 256-color foreground sequence
 */
export function Foreground256(color: number): string {
  return `${CSI}38;5;${color}m`;
}

/**
 * Create a 256-color background sequence
 */
export function Background256(color: number): string {
  return `${CSI}48;5;${color}m`;
}

/**
 * Create an RGB foreground sequence (true color)
 */
export function ForegroundRGB(r: number, g: number, b: number): string {
  return `${CSI}38;2;${r};${g};${b}m`;
}

/**
 * Create an RGB background sequence (true color)
 */
export function BackgroundRGB(r: number, g: number, b: number): string {
  return `${CSI}48;2;${r};${g};${b}m`;
}

/**
 * Create an RGB underline color sequence
 */
export function UnderlineColorRGB(r: number, g: number, b: number): string {
  return `${CSI}58;2;${r};${g};${b}m`;
}

/**
 * Create a 256-color underline sequence
 */
export function UnderlineColor256(color: number): string {
  return `${CSI}58;5;${color}m`;
}

/**
 * Set underline style (SGR 4:x)
 */
export function UnderlineStyle(style: number): string {
  return `${CSI}4:${style}m`;
}
