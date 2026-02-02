import { describe, it, expect } from 'vitest';
import { Style, style, styled } from '../src/style';

describe('Style builder', () => {
  it('should create empty style', () => {
    const s = style();
    expect(s.isEmpty()).toBe(true);
    expect(s.sequence()).toBe('');
    expect(s.render('hello')).toBe('hello');
  });

  it('should build bold style', () => {
    const s = style().bold();
    expect(s.sequence()).toBe('\x1b[1m');
    expect(s.render('hello')).toBe('\x1b[1mhello\x1b[m');
  });

  it('should build italic style', () => {
    const s = style().italic();
    expect(s.sequence()).toBe('\x1b[3m');
  });

  it('should build underline style', () => {
    const s = style().underline();
    expect(s.sequence()).toBe('\x1b[4m');
  });

  it('should chain multiple styles', () => {
    const s = style().bold().italic().underline();
    expect(s.sequence()).toBe('\x1b[1;3;4m');
  });

  it('should apply foreground colors', () => {
    expect(style().red().sequence()).toBe('\x1b[31m');
    expect(style().green().sequence()).toBe('\x1b[32m');
    expect(style().blue().sequence()).toBe('\x1b[34m');
  });

  it('should apply bright foreground colors', () => {
    expect(style().brightRed().sequence()).toBe('\x1b[91m');
    expect(style().brightGreen().sequence()).toBe('\x1b[92m');
    expect(style().brightBlue().sequence()).toBe('\x1b[94m');
  });

  it('should apply background colors', () => {
    expect(style().bgRed().sequence()).toBe('\x1b[41m');
    expect(style().bgGreen().sequence()).toBe('\x1b[42m');
    expect(style().bgBlue().sequence()).toBe('\x1b[44m');
  });

  it('should apply 256 colors', () => {
    const s = style().foreground(196);
    expect(s.sequence()).toBe('\x1b[38;5;196m');
  });

  it('should apply RGB colors', () => {
    const s = style().foreground({ r: 255, g: 128, b: 0 });
    expect(s.sequence()).toBe('\x1b[38;2;255;128;0m');
  });

  it('should apply hex colors', () => {
    const s = style().foreground('#ff8000');
    expect(s.sequence()).toBe('\x1b[38;2;255;128;0m');
  });

  it('should apply short hex colors', () => {
    const s = style().foreground('#f80');
    expect(s.sequence()).toBe('\x1b[38;2;255;136;0m');
  });

  it('should clone styles immutably', () => {
    const base = style().bold();
    const derived = base.italic();

    expect(base.sequence()).toBe('\x1b[1m');
    expect(derived.sequence()).toBe('\x1b[1;3m');
  });

  it('should merge styles', () => {
    const s1 = style().bold();
    const s2 = style().red();
    const merged = s1.merge(s2);

    expect(merged.sequence()).toBe('\x1b[1;31m');
  });

  it('should use styled helper', () => {
    const s = style().bold();
    expect(styled('hello', s)).toBe('\x1b[1mhello\x1b[m');
  });

  it('should create style with new()', () => {
    const s = Style.new(1, 31);
    expect(s.sequence()).toBe('\x1b[1;31m');
  });

  it('should handle disable flags', () => {
    expect(style().bold(false).sequence()).toBe('\x1b[22m');
    expect(style().italic(false).sequence()).toBe('\x1b[23m');
    expect(style().underline(false).sequence()).toBe('\x1b[24m');
  });

  it('should apply strikethrough', () => {
    expect(style().strikethrough().sequence()).toBe('\x1b[9m');
    expect(style().strikethrough(false).sequence()).toBe('\x1b[29m');
  });

  it('should apply reverse', () => {
    expect(style().reverse().sequence()).toBe('\x1b[7m');
    expect(style().reverse(false).sequence()).toBe('\x1b[27m');
  });

  it('should apply faint', () => {
    expect(style().faint().sequence()).toBe('\x1b[2m');
  });

  it('should apply blink', () => {
    expect(style().blink().sequence()).toBe('\x1b[5m');
    expect(style().rapidBlink().sequence()).toBe('\x1b[6m');
  });

  it('should apply conceal', () => {
    expect(style().conceal().sequence()).toBe('\x1b[8m');
  });

  it('should have bg shorthand', () => {
    const s = style().bg(45);
    expect(s.sequence()).toBe('\x1b[48;5;45m');
  });

  it('should have fg shorthand', () => {
    const s = style().fg(196);
    expect(s.sequence()).toBe('\x1b[38;5;196m');
  });
});
