import { describe, it, expect } from 'vitest';
import {
  SGR,
  ResetStyle,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Foreground256,
  Background256,
  ForegroundRGB,
  BackgroundRGB,
  AttrBold,
  AttrItalic,
  AttrUnderline,
  RedForeground,
  BlueBackground,
  BrightYellowForeground,
} from '../src/sgr';

describe('SGR sequences', () => {
  it('should generate reset sequence', () => {
    expect(ResetStyle).toBe('\x1b[m');
    expect(SGR()).toBe('\x1b[m');
  });

  it('should generate style constants', () => {
    expect(Bold).toBe('\x1b[1m');
    expect(Italic).toBe('\x1b[3m');
    expect(Underline).toBe('\x1b[4m');
    expect(Strikethrough).toBe('\x1b[9m');
  });

  it('should generate color constants', () => {
    expect(RedForeground).toBe('\x1b[31m');
    expect(BlueBackground).toBe('\x1b[44m');
    expect(BrightYellowForeground).toBe('\x1b[93m');
  });

  it('should generate SGR with single attribute', () => {
    expect(SGR(AttrBold)).toBe('\x1b[1m');
    expect(SGR(AttrItalic)).toBe('\x1b[3m');
    expect(SGR(AttrUnderline)).toBe('\x1b[4m');
  });

  it('should generate SGR with multiple attributes', () => {
    expect(SGR(AttrBold, AttrItalic)).toBe('\x1b[1;3m');
    expect(SGR(1, 3, 4)).toBe('\x1b[1;3;4m');
  });

  it('should generate 256-color sequences', () => {
    expect(Foreground256(196)).toBe('\x1b[38;5;196m');
    expect(Background256(21)).toBe('\x1b[48;5;21m');
    expect(Foreground256(0)).toBe('\x1b[38;5;0m');
    expect(Foreground256(255)).toBe('\x1b[38;5;255m');
  });

  it('should generate RGB sequences', () => {
    expect(ForegroundRGB(255, 0, 0)).toBe('\x1b[38;2;255;0;0m');
    expect(BackgroundRGB(0, 128, 255)).toBe('\x1b[48;2;0;128;255m');
    expect(ForegroundRGB(0, 0, 0)).toBe('\x1b[38;2;0;0;0m');
    expect(BackgroundRGB(255, 255, 255)).toBe('\x1b[48;2;255;255;255m');
  });
});
