import { noFizzNoBuzz } from '../src/noFizzNoBuzz';

describe('noFizzNoBuzz', () => {
  describe('Requirement 1 — Return number as string for non-multiples of 3 or 5', () => {
    it('returns "1" for 1', () => {
      expect(noFizzNoBuzz(1)).toBe('1');
    });

    it('returns "2" for 2', () => {
      expect(noFizzNoBuzz(2)).toBe('2');
    });

    it('returns "4" for 4', () => {
      expect(noFizzNoBuzz(4)).toBe('4');
    });

    it('returns "7" for 7', () => {
      expect(noFizzNoBuzz(7)).toBe('7');
    });

    it('returns "11" for 11', () => {
      expect(noFizzNoBuzz(11)).toBe('11');
    });
  });

  describe('Requirement 3 — Negative integers', () => {
    it('returns "-1" for -1', () => {
      expect(noFizzNoBuzz(-1)).toBe('-1');
    });

    it('returns "-2" for -2', () => {
      expect(noFizzNoBuzz(-2)).toBe('-2');
    });

    it('returns "-4" for -4', () => {
      expect(noFizzNoBuzz(-4)).toBe('-4');
    });
  });
});
