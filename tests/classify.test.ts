import { classify } from '../src/classify';

describe('classify', () => {
  describe('FizzBuzz branch — multiples of both 3 and 5', () => {
    it('returns "FizzBuzz" for 15', () => {
      expect(classify(15)).toBe('FizzBuzz');
    });

    it('returns "FizzBuzz" for 30', () => {
      expect(classify(30)).toBe('FizzBuzz');
    });

    it('returns "FizzBuzz" for 0', () => {
      expect(classify(0)).toBe('FizzBuzz');
    });

    it('returns "FizzBuzz" for -15', () => {
      expect(classify(-15)).toBe('FizzBuzz');
    });
  });

  describe('Fizz branch — multiples of 3 only', () => {
    it('returns "Fizz" for 3', () => {
      expect(classify(3)).toBe('Fizz');
    });

    it('returns "Fizz" for 6', () => {
      expect(classify(6)).toBe('Fizz');
    });

    it('returns "Fizz" for -3', () => {
      expect(classify(-3)).toBe('Fizz');
    });
  });

  describe('Buzz branch — multiples of 5 only', () => {
    it('returns "Buzz" for 5', () => {
      expect(classify(5)).toBe('Buzz');
    });

    it('returns "Buzz" for 10', () => {
      expect(classify(10)).toBe('Buzz');
    });

    it('returns "Buzz" for -5', () => {
      expect(classify(-5)).toBe('Buzz');
    });
  });

  describe('NoFizzNoBuzz branch — fallback', () => {
    it('returns "1" for 1', () => {
      expect(classify(1)).toBe('1');
    });

    it('returns "7" for 7', () => {
      expect(classify(7)).toBe('7');
    });

    it('returns "-1" for -1', () => {
      expect(classify(-1)).toBe('-1');
    });
  });
});
