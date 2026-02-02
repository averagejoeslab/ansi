/**
 * ANSI escape sequence constants and control characters
 */

// Control characters
export const ESC = '\x1b';
export const BEL = '\x07';
export const BS = '\x08';
export const HT = '\x09';
export const LF = '\x0a';
export const VT = '\x0b';
export const FF = '\x0c';
export const CR = '\x0d';
export const SO = '\x0e';
export const SI = '\x0f';
export const DEL = '\x7f';

// Escape sequence introducers
export const CSI = `${ESC}[`;
export const OSC = `${ESC}]`;
export const DCS = `${ESC}P`;
export const APC = `${ESC}_`;
export const PM = `${ESC}^`;
export const SOS = `${ESC}X`;

// String terminators
export const ST = `${ESC}\\`;
export const ST_BEL = BEL;

// C1 control codes (8-bit)
export const C1_CSI = '\x9b';
export const C1_OSC = '\x9d';
export const C1_DCS = '\x90';
export const C1_APC = '\x9f';
export const C1_PM = '\x9e';
export const C1_SOS = '\x98';
export const C1_ST = '\x9c';

// Special sequences
export const RIS = `${ESC}c`; // Reset to Initial State
