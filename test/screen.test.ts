import { describe, it, expect } from 'vitest';
import {
  EraseDisplay,
  EraseScreenBelow,
  EraseScreenAbove,
  EraseEntireScreen,
  EraseEntireDisplay,
  EraseLine,
  EraseLineRight,
  EraseLineLeft,
  EraseEntireLine,
  ScrollUp,
  ScrollDown,
  InsertLine,
  DeleteLine,
  InsertCharacter,
  DeleteCharacter,
  EraseCharacter,
  RepeatPreviousCharacter,
  SetTopBottomMargins,
  SetLeftRightMargins,
  TabClear,
  EnableAlternateBuffer,
  DisableAlternateBuffer,
  EnableBracketedPaste,
  DisableBracketedPaste,
} from '../src/screen';

describe('Screen sequences', () => {
  describe('EraseDisplay', () => {
    it('should generate erase display sequences', () => {
      expect(EraseDisplay()).toBe('\x1b[J');
      expect(EraseDisplay(0)).toBe('\x1b[J');
      expect(EraseDisplay(1)).toBe('\x1b[1J');
      expect(EraseDisplay(2)).toBe('\x1b[2J');
      expect(EraseDisplay(3)).toBe('\x1b[3J');
    });

    it('should have constants for common values', () => {
      expect(EraseScreenBelow).toBe('\x1b[J');
      expect(EraseScreenAbove).toBe('\x1b[1J');
      expect(EraseEntireScreen).toBe('\x1b[2J');
      expect(EraseEntireDisplay).toBe('\x1b[3J');
    });
  });

  describe('EraseLine', () => {
    it('should generate erase line sequences', () => {
      expect(EraseLine()).toBe('\x1b[K');
      expect(EraseLine(0)).toBe('\x1b[K');
      expect(EraseLine(1)).toBe('\x1b[1K');
      expect(EraseLine(2)).toBe('\x1b[2K');
    });

    it('should have constants for common values', () => {
      expect(EraseLineRight).toBe('\x1b[K');
      expect(EraseLineLeft).toBe('\x1b[1K');
      expect(EraseEntireLine).toBe('\x1b[2K');
    });
  });

  describe('Scroll', () => {
    it('should generate scroll up sequences', () => {
      expect(ScrollUp()).toBe('\x1b[S');
      expect(ScrollUp(1)).toBe('\x1b[S');
      expect(ScrollUp(5)).toBe('\x1b[5S');
    });

    it('should generate scroll down sequences', () => {
      expect(ScrollDown()).toBe('\x1b[T');
      expect(ScrollDown(1)).toBe('\x1b[T');
      expect(ScrollDown(3)).toBe('\x1b[3T');
    });
  });

  describe('Line operations', () => {
    it('should generate insert line sequences', () => {
      expect(InsertLine()).toBe('\x1b[L');
      expect(InsertLine(1)).toBe('\x1b[L');
      expect(InsertLine(5)).toBe('\x1b[5L');
    });

    it('should generate delete line sequences', () => {
      expect(DeleteLine()).toBe('\x1b[M');
      expect(DeleteLine(3)).toBe('\x1b[3M');
    });
  });

  describe('Character operations', () => {
    it('should generate insert character sequences', () => {
      expect(InsertCharacter()).toBe('\x1b[@');
      expect(InsertCharacter(5)).toBe('\x1b[5@');
    });

    it('should generate delete character sequences', () => {
      expect(DeleteCharacter()).toBe('\x1b[P');
      expect(DeleteCharacter(3)).toBe('\x1b[3P');
    });

    it('should generate erase character sequences', () => {
      expect(EraseCharacter()).toBe('\x1b[X');
      expect(EraseCharacter(2)).toBe('\x1b[2X');
    });

    it('should generate repeat character sequences', () => {
      expect(RepeatPreviousCharacter()).toBe('\x1b[b');
      expect(RepeatPreviousCharacter(10)).toBe('\x1b[10b');
    });
  });

  describe('Margins', () => {
    it('should generate top/bottom margin sequences', () => {
      expect(SetTopBottomMargins()).toBe('\x1b[;r');
      expect(SetTopBottomMargins(5, 20)).toBe('\x1b[5;20r');
      expect(SetTopBottomMargins(1, 24)).toBe('\x1b[1;24r');
    });

    it('should generate left/right margin sequences', () => {
      expect(SetLeftRightMargins()).toBe('\x1b[;s');
      expect(SetLeftRightMargins(10, 70)).toBe('\x1b[10;70s');
    });
  });

  describe('Tab operations', () => {
    it('should generate tab clear sequences', () => {
      expect(TabClear()).toBe('\x1b[g');
      expect(TabClear(0)).toBe('\x1b[g');
      expect(TabClear(3)).toBe('\x1b[3g');
    });
  });

  describe('Mode toggles', () => {
    it('should have alternate buffer sequences', () => {
      expect(EnableAlternateBuffer).toBe('\x1b[?1049h');
      expect(DisableAlternateBuffer).toBe('\x1b[?1049l');
    });

    it('should have bracketed paste sequences', () => {
      expect(EnableBracketedPaste).toBe('\x1b[?2004h');
      expect(DisableBracketedPaste).toBe('\x1b[?2004l');
    });
  });
});
