import { describe, it, expect } from 'vitest';
import {
  hexToRGB,
  rgbToHex,
  rgbToHSL,
  hslToRGB,
  rgbTo256,
  palette256ToRGB,
  luminance,
  contrastRatio,
  isLight,
  isDark,
  blend,
  lighten,
  darken,
  complement,
} from '../src/color';

describe('Color utilities', () => {
  describe('hexToRGB', () => {
    it('should parse 6-digit hex', () => {
      expect(hexToRGB('#ff0000')).toEqual({ r: 255, g: 0, b: 0 });
      expect(hexToRGB('#00ff00')).toEqual({ r: 0, g: 255, b: 0 });
      expect(hexToRGB('#0000ff')).toEqual({ r: 0, g: 0, b: 255 });
      expect(hexToRGB('#ffffff')).toEqual({ r: 255, g: 255, b: 255 });
    });

    it('should parse 3-digit hex', () => {
      expect(hexToRGB('#f00')).toEqual({ r: 255, g: 0, b: 0 });
      expect(hexToRGB('#0f0')).toEqual({ r: 0, g: 255, b: 0 });
      expect(hexToRGB('#00f')).toEqual({ r: 0, g: 0, b: 255 });
    });

    it('should handle without hash', () => {
      expect(hexToRGB('ff0000')).toEqual({ r: 255, g: 0, b: 0 });
      expect(hexToRGB('f00')).toEqual({ r: 255, g: 0, b: 0 });
    });
  });

  describe('rgbToHex', () => {
    it('should convert RGB to hex', () => {
      expect(rgbToHex({ r: 255, g: 0, b: 0 })).toBe('#ff0000');
      expect(rgbToHex({ r: 0, g: 255, b: 0 })).toBe('#00ff00');
      expect(rgbToHex({ r: 0, g: 0, b: 255 })).toBe('#0000ff');
      expect(rgbToHex({ r: 255, g: 255, b: 255 })).toBe('#ffffff');
      expect(rgbToHex({ r: 0, g: 0, b: 0 })).toBe('#000000');
    });
  });

  describe('RGB <-> HSL conversion', () => {
    it('should convert RGB to HSL', () => {
      const hsl = rgbToHSL({ r: 255, g: 0, b: 0 });
      expect(hsl.h).toBeCloseTo(0, 1);
      expect(hsl.s).toBeCloseTo(1, 1);
      expect(hsl.l).toBeCloseTo(0.5, 1);
    });

    it('should convert HSL back to RGB', () => {
      const rgb = hslToRGB({ h: 0, s: 1, l: 0.5 });
      expect(rgb.r).toBe(255);
      expect(rgb.g).toBe(0);
      expect(rgb.b).toBe(0);
    });

    it('should handle grayscale', () => {
      const hsl = rgbToHSL({ r: 128, g: 128, b: 128 });
      expect(hsl.s).toBe(0);
    });
  });

  describe('rgbTo256', () => {
    it('should convert black', () => {
      expect(rgbTo256({ r: 0, g: 0, b: 0 })).toBe(16);
    });

    it('should convert white', () => {
      expect(rgbTo256({ r: 255, g: 255, b: 255 })).toBe(231);
    });

    it('should convert grayscale', () => {
      const gray = rgbTo256({ r: 128, g: 128, b: 128 });
      expect(gray).toBeGreaterThanOrEqual(232);
      expect(gray).toBeLessThanOrEqual(255);
    });
  });

  describe('palette256ToRGB', () => {
    it('should convert standard colors', () => {
      expect(palette256ToRGB(0)).toEqual({ r: 0, g: 0, b: 0 });
      expect(palette256ToRGB(7)).toEqual({ r: 192, g: 192, b: 192 });
      expect(palette256ToRGB(15)).toEqual({ r: 255, g: 255, b: 255 });
    });

    it('should throw for invalid index', () => {
      expect(() => palette256ToRGB(-1)).toThrow();
      expect(() => palette256ToRGB(256)).toThrow();
    });
  });

  describe('luminance', () => {
    it('should return 0 for black', () => {
      expect(luminance({ r: 0, g: 0, b: 0 })).toBeCloseTo(0, 3);
    });

    it('should return ~1 for white', () => {
      expect(luminance({ r: 255, g: 255, b: 255 })).toBeCloseTo(1, 3);
    });
  });

  describe('contrastRatio', () => {
    it('should return 21 for black and white', () => {
      const black = { r: 0, g: 0, b: 0 };
      const white = { r: 255, g: 255, b: 255 };
      expect(contrastRatio(black, white)).toBeCloseTo(21, 0);
    });

    it('should return 1 for same colors', () => {
      const color = { r: 128, g: 128, b: 128 };
      expect(contrastRatio(color, color)).toBeCloseTo(1, 3);
    });
  });

  describe('isLight/isDark', () => {
    it('should identify white as light', () => {
      expect(isLight({ r: 255, g: 255, b: 255 })).toBe(true);
      expect(isDark({ r: 255, g: 255, b: 255 })).toBe(false);
    });

    it('should identify black as dark', () => {
      expect(isLight({ r: 0, g: 0, b: 0 })).toBe(false);
      expect(isDark({ r: 0, g: 0, b: 0 })).toBe(true);
    });
  });

  describe('blend', () => {
    it('should blend two colors', () => {
      const black = { r: 0, g: 0, b: 0 };
      const white = { r: 255, g: 255, b: 255 };
      const gray = blend(black, white, 0.5);
      expect(gray.r).toBeCloseTo(128, 0);
      expect(gray.g).toBeCloseTo(128, 0);
      expect(gray.b).toBeCloseTo(128, 0);
    });

    it('should return first color at 0', () => {
      const c1 = { r: 100, g: 100, b: 100 };
      const c2 = { r: 200, g: 200, b: 200 };
      expect(blend(c1, c2, 0)).toEqual(c1);
    });

    it('should return second color at 1', () => {
      const c1 = { r: 100, g: 100, b: 100 };
      const c2 = { r: 200, g: 200, b: 200 };
      expect(blend(c1, c2, 1)).toEqual(c2);
    });
  });

  describe('lighten/darken', () => {
    it('should lighten a color', () => {
      const dark = { r: 100, g: 100, b: 100 };
      const lighter = lighten(dark, 0.2);
      expect(luminance(lighter)).toBeGreaterThan(luminance(dark));
    });

    it('should darken a color', () => {
      const light = { r: 200, g: 200, b: 200 };
      const darker = darken(light, 0.2);
      expect(luminance(darker)).toBeLessThan(luminance(light));
    });
  });

  describe('complement', () => {
    it('should return complementary color', () => {
      const red = { r: 255, g: 0, b: 0 };
      const comp = complement(red);
      // Complement of red is cyan
      expect(comp.r).toBeLessThan(50);
      expect(comp.g).toBeGreaterThan(200);
      expect(comp.b).toBeGreaterThan(200);
    });
  });
});
