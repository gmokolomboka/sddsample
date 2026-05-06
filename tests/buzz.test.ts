import { buzz } from '../src/buzz';

describe('buzz', () => {
  describe('Requirement 1 — Buzz output for multiples of 5', () => {
    it('returns "Buzz" for 5', () => {
      expect(buzz(5)).toBe('Buzz');
    });

    it('returns "Buzz" for 10', () => {
      expect(buzz(10)).toBe('Buzz');
    });

    it('returns "Buzz" for 25', () => {
      expect(buzz(25)).toBe('Buzz');
    });

    it('returns "Buzz" for 0', () => {
      expect(buzz(0)).toBe('Buzz');
    });
  });

  describe('Requirement 2 — Passthrough for non-multiples of 5', () => {
    it('returns "1" for 1', () => {
      expect(buzz(1)).toBe('1');
    });

    it('returns "3" for 3', () => {
      expect(buzz(3)).toBe('3');
    });

    it('returns "7" for 7', () => {
      expect(buzz(7)).toBe('7');
    });
  });

  describe('Requirement 3 — Negative integers', () => {
    it('returns "Buzz" for -5', () => {
      expect(buzz(-5)).toBe('Buzz');
    });

    it('returns "Buzz" for -10', () => {
      expect(buzz(-10)).toBe('Buzz');
    });

    it('returns "-1" for -1', () => {
      expect(buzz(-1)).toBe('-1');
    });

    it('returns "-3" for -3', () => {
      expect(buzz(-3)).toBe('-3');
    });
  });
});
