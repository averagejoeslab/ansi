/**
 * Fluent style builder for ANSI SGR sequences
 */

import { CSI } from './constants';
import {
  AttrReset,
  AttrBold,
  AttrFaint,
  AttrItalic,
  AttrUnderline,
  AttrBlink,
  AttrRapidBlink,
  AttrReverse,
  AttrConceal,
  AttrStrikethrough,
  AttrNormalIntensity,
  AttrNoItalic,
  AttrNoUnderline,
  AttrNoBlink,
  AttrNoReverse,
  AttrNoConceal,
  AttrNoStrikethrough,
  AttrDefaultForeground,
  AttrDefaultBackground,
  ResetStyle,
} from './sgr';

export type Color =
  | number // 0-255 for 256-color palette
  | { r: number; g: number; b: number } // RGB true color
  | string; // hex color like "#ff0000" or "ff0000"

/**
 * Parse a color value into RGB components or palette index
 */
function parseColor(
  color: Color
): { type: '256'; value: number } | { type: 'rgb'; r: number; g: number; b: number } {
  if (typeof color === 'number') {
    return { type: '256', value: Math.max(0, Math.min(255, color)) };
  }
  if (typeof color === 'object') {
    return {
      type: 'rgb',
      r: Math.max(0, Math.min(255, color.r)),
      g: Math.max(0, Math.min(255, color.g)),
      b: Math.max(0, Math.min(255, color.b)),
    };
  }
  // Parse hex string
  let hex = color.replace(/^#/, '');
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map((c) => c + c)
      .join('');
  }
  const num = parseInt(hex, 16);
  return {
    type: 'rgb',
    r: (num >> 16) & 0xff,
    g: (num >> 8) & 0xff,
    b: num & 0xff,
  };
}

/**
 * Build a color SGR sequence
 */
function buildColorSequence(color: Color, type: 'fg' | 'bg' | 'ul'): string {
  const parsed = parseColor(color);
  const base = type === 'fg' ? 38 : type === 'bg' ? 48 : 58;

  if (parsed.type === '256') {
    return `${base};5;${parsed.value}`;
  }
  return `${base};2;${parsed.r};${parsed.g};${parsed.b}`;
}

/**
 * Style builder class for creating ANSI styled text
 */
export class Style {
  private attrs: string[] = [];

  constructor(attrs: string[] = []) {
    this.attrs = [...attrs];
  }

  /**
   * Create a new Style with the given attributes
   */
  static new(...attrs: number[]): Style {
    return new Style(attrs.map(String));
  }

  /**
   * Clone this style
   */
  clone(): Style {
    return new Style(this.attrs);
  }

  /**
   * Add an attribute to the style
   */
  private add(attr: string | number): Style {
    const s = this.clone();
    s.attrs.push(String(attr));
    return s;
  }

  /**
   * Add multiple attributes
   */
  private addMany(...attrs: (string | number)[]): Style {
    const s = this.clone();
    for (const attr of attrs) {
      s.attrs.push(String(attr));
    }
    return s;
  }

  // Text style methods

  bold(enable = true): Style {
    return this.add(enable ? AttrBold : AttrNormalIntensity);
  }

  faint(enable = true): Style {
    return this.add(enable ? AttrFaint : AttrNormalIntensity);
  }

  italic(enable = true): Style {
    return this.add(enable ? AttrItalic : AttrNoItalic);
  }

  underline(enable = true): Style {
    return this.add(enable ? AttrUnderline : AttrNoUnderline);
  }

  blink(enable = true): Style {
    return this.add(enable ? AttrBlink : AttrNoBlink);
  }

  rapidBlink(enable = true): Style {
    return this.add(enable ? AttrRapidBlink : AttrNoBlink);
  }

  reverse(enable = true): Style {
    return this.add(enable ? AttrReverse : AttrNoReverse);
  }

  conceal(enable = true): Style {
    return this.add(enable ? AttrConceal : AttrNoConceal);
  }

  strikethrough(enable = true): Style {
    return this.add(enable ? AttrStrikethrough : AttrNoStrikethrough);
  }

  // Color methods

  foreground(color: Color): Style {
    return this.add(buildColorSequence(color, 'fg'));
  }

  fg(color: Color): Style {
    return this.foreground(color);
  }

  background(color: Color): Style {
    return this.add(buildColorSequence(color, 'bg'));
  }

  bg(color: Color): Style {
    return this.background(color);
  }

  underlineColor(color: Color): Style {
    return this.add(buildColorSequence(color, 'ul'));
  }

  // Standard foreground colors

  black(): Style {
    return this.add(30);
  }
  red(): Style {
    return this.add(31);
  }
  green(): Style {
    return this.add(32);
  }
  yellow(): Style {
    return this.add(33);
  }
  blue(): Style {
    return this.add(34);
  }
  magenta(): Style {
    return this.add(35);
  }
  cyan(): Style {
    return this.add(36);
  }
  white(): Style {
    return this.add(37);
  }
  defaultForeground(): Style {
    return this.add(AttrDefaultForeground);
  }

  // Bright foreground colors

  brightBlack(): Style {
    return this.add(90);
  }
  brightRed(): Style {
    return this.add(91);
  }
  brightGreen(): Style {
    return this.add(92);
  }
  brightYellow(): Style {
    return this.add(93);
  }
  brightBlue(): Style {
    return this.add(94);
  }
  brightMagenta(): Style {
    return this.add(95);
  }
  brightCyan(): Style {
    return this.add(96);
  }
  brightWhite(): Style {
    return this.add(97);
  }

  // Standard background colors

  bgBlack(): Style {
    return this.add(40);
  }
  bgRed(): Style {
    return this.add(41);
  }
  bgGreen(): Style {
    return this.add(42);
  }
  bgYellow(): Style {
    return this.add(43);
  }
  bgBlue(): Style {
    return this.add(44);
  }
  bgMagenta(): Style {
    return this.add(45);
  }
  bgCyan(): Style {
    return this.add(46);
  }
  bgWhite(): Style {
    return this.add(47);
  }
  defaultBackground(): Style {
    return this.add(AttrDefaultBackground);
  }

  // Bright background colors

  bgBrightBlack(): Style {
    return this.add(100);
  }
  bgBrightRed(): Style {
    return this.add(101);
  }
  bgBrightGreen(): Style {
    return this.add(102);
  }
  bgBrightYellow(): Style {
    return this.add(103);
  }
  bgBrightBlue(): Style {
    return this.add(104);
  }
  bgBrightMagenta(): Style {
    return this.add(105);
  }
  bgBrightCyan(): Style {
    return this.add(106);
  }
  bgBrightWhite(): Style {
    return this.add(107);
  }

  /**
   * Get the SGR sequence for this style
   */
  sequence(): string {
    if (this.attrs.length === 0) return '';
    return `${CSI}${this.attrs.join(';')}m`;
  }

  /**
   * Alias for sequence()
   */
  toString(): string {
    return this.sequence();
  }

  /**
   * Apply this style to a string and reset afterwards
   */
  render(text: string): string {
    if (this.attrs.length === 0) return text;
    return `${this.sequence()}${text}${ResetStyle}`;
  }

  /**
   * Alias for render()
   */
  styled(text: string): string {
    return this.render(text);
  }

  /**
   * Check if this style has any attributes
   */
  isEmpty(): boolean {
    return this.attrs.length === 0;
  }

  /**
   * Merge another style into this one
   */
  merge(other: Style): Style {
    return new Style([...this.attrs, ...other.attrs]);
  }
}

/**
 * Create a new style builder
 */
export function style(): Style {
  return new Style();
}

/**
 * Convenience function to create styled text
 */
export function styled(text: string, s: Style): string {
  return s.render(text);
}
