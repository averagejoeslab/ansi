import { describe, it, expect } from 'vitest';
import { strip, stringWidth, truncate, padLeft, padRight, center } from '../src/width';

describe('Width utilities', () => {
  describe('strip', () => {
    it('should return plain text unchanged', () => {
      expect(strip('hello world')).toBe('hello world');
    });

    it('should strip simple SGR sequences', () => {
      expect(strip('\x1b[1mhello\x1b[m')).toBe('hello');
      expect(strip('\x1b[31mred\x1b[0m')).toBe('red');
    });

    it('should strip multiple SGR sequences', () => {
      expect(strip('\x1b[1m\x1b[31mhello\x1b[0m')).toBe('hello');
      expect(strip('\x1b[1;31mhello\x1b[m')).toBe('hello');
    });

    it('should strip complex SGR sequences', () => {
      expect(strip('\x1b[38;5;196mhello\x1b[m')).toBe('hello');
      expect(strip('\x1b[38;2;255;0;0mhello\x1b[m')).toBe('hello');
    });

    it('should strip cursor sequences', () => {
      expect(strip('\x1b[2Jhello')).toBe('hello');
      expect(strip('\x1b[10;20Hworld')).toBe('world');
    });

    it('should strip OSC sequences', () => {
      expect(strip('\x1b]0;title\x1b\\hello')).toBe('hello');
      expect(strip('\x1b]0;title\x07hello')).toBe('hello');
    });

    it('should handle empty string', () => {
      expect(strip('')).toBe('');
    });

    it('should handle string with no escape sequences', () => {
      expect(strip('no escapes here')).toBe('no escapes here');
    });

    it('should preserve non-ANSI content', () => {
      expect(strip('hello\nworld')).toBe('hello\nworld');
      expect(strip('hello\tworld')).toBe('hello\tworld');
    });
  });

  describe('stringWidth', () => {
    it('should return 0 for empty string', () => {
      expect(stringWidth('')).toBe(0);
    });

    it('should count ASCII characters', () => {
      expect(stringWidth('hello')).toBe(5);
      expect(stringWidth('hello world')).toBe(11);
    });

    it('should ignore ANSI sequences', () => {
      expect(stringWidth('\x1b[31mhello\x1b[m')).toBe(5);
      expect(stringWidth('\x1b[1;31;42mtext\x1b[0m')).toBe(4);
    });

    it('should count wide characters as 2', () => {
      expect(stringWidth('你好')).toBe(4);
      expect(stringWidth('日本語')).toBe(6);
      expect(stringWidth('한글')).toBe(4);
    });

    it('should handle mixed width characters', () => {
      expect(stringWidth('hello你好')).toBe(9);
    });

    it('should handle emoji', () => {
      // Most emoji are displayed as 2 cells wide
      expect(stringWidth('👋')).toBe(2);
      expect(stringWidth('🎉')).toBe(2);
    });

    it('should handle control characters as 0 width', () => {
      expect(stringWidth('\x00')).toBe(0);
      expect(stringWidth('\x1f')).toBe(0);
    });
  });

  describe('truncate', () => {
    it('should return string unchanged if under max width', () => {
      expect(truncate('hello', 10)).toBe('hello');
    });

    it('should truncate to max width', () => {
      expect(truncate('hello world', 5)).toBe('hello');
    });

    it('should handle zero width', () => {
      expect(truncate('hello', 0)).toBe('');
    });

    it('should preserve ANSI sequences', () => {
      const result = truncate('\x1b[31mhello world\x1b[m', 5);
      expect(result).toBe('\x1b[31mhello');
    });

    it('should handle wide characters', () => {
      expect(truncate('你好世界', 4)).toBe('你好');
      expect(truncate('你好世界', 5)).toBe('你好');
      expect(truncate('你好世界', 6)).toBe('你好世');
    });
  });

  describe('padLeft', () => {
    it('should pad string on the left', () => {
      expect(padLeft('hello', 10)).toBe('     hello');
    });

    it('should not pad if already at or over width', () => {
      expect(padLeft('hello', 5)).toBe('hello');
      expect(padLeft('hello', 3)).toBe('hello');
    });

    it('should use custom padding character', () => {
      expect(padLeft('hi', 5, '-')).toBe('---hi');
    });

    it('should handle ANSI sequences', () => {
      expect(padLeft('\x1b[31mhi\x1b[m', 5)).toBe('   \x1b[31mhi\x1b[m');
    });
  });

  describe('padRight', () => {
    it('should pad string on the right', () => {
      expect(padRight('hello', 10)).toBe('hello     ');
    });

    it('should not pad if already at or over width', () => {
      expect(padRight('hello', 5)).toBe('hello');
      expect(padRight('hello', 3)).toBe('hello');
    });

    it('should use custom padding character', () => {
      expect(padRight('hi', 5, '-')).toBe('hi---');
    });
  });

  describe('center', () => {
    it('should center string', () => {
      expect(center('hi', 6)).toBe('  hi  ');
    });

    it('should handle odd padding', () => {
      expect(center('hi', 7)).toBe('  hi   ');
    });

    it('should not pad if already at or over width', () => {
      expect(center('hello', 5)).toBe('hello');
      expect(center('hello', 3)).toBe('hello');
    });

    it('should use custom padding character', () => {
      expect(center('hi', 6, '-')).toBe('--hi--');
    });
  });
});
