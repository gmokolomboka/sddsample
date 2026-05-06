import { fizzBuzz } from '../src/fizzBuzz';

describe('fizzBuzz', () => {
  describe('Requirement 1 — FizzBuzz output for multiples of both 3 and 5', () => {
    it('returns "FizzBuzz" for 15', () => {
      expect(fizzBuzz(15)).toBe('FizzBuzz');
    });

    it('returns "FizzBuzz" for 30', () => {
      expect(fizzBuzz(30)).toBe('FizzBuzz');
    });

    it('returns "FizzBuzz" for 45', () => {
      expect(fizzBuzz(45)).toBe('FizzBuzz');
    });

    it('returns "FizzBuzz" for 0', () => {
      expect(fizzBuzz(0)).toBe('FizzBuzz');
    });
  });

  describe('Requirement 2 — Passthrough for partial or no match', () => {
    it('returns "3" for 3 (divisible by 3 only)', () => {
      expect(fizzBuzz(3)).toBe('3');
    });

    it('returns "5" for 5 (divisible by 5 only)', () => {
      expect(fizzBuzz(5)).toBe('5');
    });

    it('returns "1" for 1 (neither)', () => {
      expect(fizzBuzz(1)).toBe('1');
    });
  });

  describe('Requirement 3 — Negative integers', () => {
    it('returns "FizzBuzz" for -15', () => {
      expect(fizzBuzz(-15)).toBe('FizzBuzz');
    });

    it('returns "FizzBuzz" for -30', () => {
      expect(fizzBuzz(-30)).toBe('FizzBuzz');
    });

    it('returns "-3" for -3', () => {
      expect(fizzBuzz(-3)).toBe('-3');
    });

    it('returns "-5" for -5', () => {
      expect(fizzBuzz(-5)).toBe('-5');
    });
  });
});
