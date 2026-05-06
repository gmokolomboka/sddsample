import { fizz } from '../src/fizz';

describe('fizz', () => {
  describe('Requirement 1 — Fizz output for multiples of 3', () => {
    it('returns "Fizz" for 3', () => {
      expect(fizz(3)).toBe('Fizz');
    });

    it('returns "Fizz" for 6', () => {
      expect(fizz(6)).toBe('Fizz');
    });

    it('returns "Fizz" for 9', () => {
      expect(fizz(9)).toBe('Fizz');
    });

    it('returns "Fizz" for 0', () => {
      expect(fizz(0)).toBe('Fizz');
    });
  });

  describe('Requirement 2 — Passthrough for non-multiples of 3', () => {
    it('returns "1" for 1', () => {
      expect(fizz(1)).toBe('1');
    });

    it('returns "2" for 2', () => {
      expect(fizz(2)).toBe('2');
    });

    it('returns "4" for 4', () => {
      expect(fizz(4)).toBe('4');
    });
  });

  describe('Requirement 3 — Negative integers', () => {
    it('returns "Fizz" for -3', () => {
      expect(fizz(-3)).toBe('Fizz');
    });

    it('returns "Fizz" for -6', () => {
      expect(fizz(-6)).toBe('Fizz');
    });

    it('returns "-1" for -1', () => {
      expect(fizz(-1)).toBe('-1');
    });

    it('returns "-2" for -2', () => {
      expect(fizz(-2)).toBe('-2');
    });
  });
});
