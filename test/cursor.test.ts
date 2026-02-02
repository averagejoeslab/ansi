import { describe, it, expect } from 'vitest';
import {
  SaveCursor,
  RestoreCursor,
  HideCursor,
  ShowCursor,
  CursorUp,
  CursorDown,
  CursorRight,
  CursorLeft,
  CursorNextLine,
  CursorPreviousLine,
  CursorHorizontalAbsolute,
  CursorPosition,
  CursorHome,
  CursorVerticalAbsolute,
  CursorForwardTab,
  CursorBackwardTab,
  SetCursorStyle,
} from '../src/cursor';

describe('Cursor sequences', () => {
  it('should generate save/restore cursor sequences', () => {
    expect(SaveCursor).toBe('\x1b7');
    expect(RestoreCursor).toBe('\x1b8');
  });

  it('should generate hide/show cursor sequences', () => {
    expect(HideCursor).toBe('\x1b[?25l');
    expect(ShowCursor).toBe('\x1b[?25h');
  });

  it('should generate cursor movement sequences', () => {
    expect(CursorUp()).toBe('\x1b[A');
    expect(CursorUp(1)).toBe('\x1b[A');
    expect(CursorUp(5)).toBe('\x1b[5A');

    expect(CursorDown()).toBe('\x1b[B');
    expect(CursorDown(3)).toBe('\x1b[3B');

    expect(CursorRight()).toBe('\x1b[C');
    expect(CursorRight(10)).toBe('\x1b[10C');

    expect(CursorLeft()).toBe('\x1b[D');
    expect(CursorLeft(2)).toBe('\x1b[2D');
  });

  it('should generate line movement sequences', () => {
    expect(CursorNextLine()).toBe('\x1b[E');
    expect(CursorNextLine(4)).toBe('\x1b[4E');

    expect(CursorPreviousLine()).toBe('\x1b[F');
    expect(CursorPreviousLine(2)).toBe('\x1b[2F');
  });

  it('should generate column positioning sequences', () => {
    expect(CursorHorizontalAbsolute()).toBe('\x1b[G');
    expect(CursorHorizontalAbsolute(1)).toBe('\x1b[G');
    expect(CursorHorizontalAbsolute(10)).toBe('\x1b[10G');
  });

  it('should generate cursor position sequences', () => {
    expect(CursorHome).toBe('\x1b[H');
    expect(CursorPosition()).toBe('\x1b[H');
    expect(CursorPosition(1, 1)).toBe('\x1b[H');
    expect(CursorPosition(5, 10)).toBe('\x1b[5;10H');
    expect(CursorPosition(1, 5)).toBe('\x1b[;5H');
    expect(CursorPosition(5, 1)).toBe('\x1b[5;H');
  });

  it('should generate vertical position sequences', () => {
    expect(CursorVerticalAbsolute()).toBe('\x1b[d');
    expect(CursorVerticalAbsolute(1)).toBe('\x1b[d');
    expect(CursorVerticalAbsolute(5)).toBe('\x1b[5d');
  });

  it('should generate tab sequences', () => {
    expect(CursorForwardTab()).toBe('\x1b[I');
    expect(CursorForwardTab(3)).toBe('\x1b[3I');

    expect(CursorBackwardTab()).toBe('\x1b[Z');
    expect(CursorBackwardTab(2)).toBe('\x1b[2Z');
  });

  it('should generate cursor style sequences', () => {
    expect(SetCursorStyle(0)).toBe('\x1b[ q');
    expect(SetCursorStyle(1)).toBe('\x1b[1 q');
    expect(SetCursorStyle(2)).toBe('\x1b[2 q');
    expect(SetCursorStyle(5)).toBe('\x1b[5 q');
  });

  it('should handle zero or negative values', () => {
    expect(CursorUp(0)).toBe('');
    expect(CursorUp(-1)).toBe('');
    expect(CursorDown(0)).toBe('');
    expect(CursorRight(0)).toBe('');
    expect(CursorLeft(0)).toBe('');
  });
});
