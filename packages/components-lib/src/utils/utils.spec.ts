import { versioningComparisonFn, regularComparisonFn, splitterTextArea } from './utils';

describe('utils', () => {
  it('placeholder test', () => {
    expect(true).toBe(true);
  });

  describe('utils', () => {
    describe('versioningComparisonFn', () => {
      it('should return 0 for equal versions', () => {
        expect(versioningComparisonFn('1.2.3', '1.2.3')).toBe(0);
        expect(versioningComparisonFn('0.0.0', '0.0.0')).toBe(0);
      });

      it('should return -1 if first version is less than second', () => {
        expect(versioningComparisonFn('1.2.3', '1.2.4')).toBe(-1);
        expect(versioningComparisonFn('1.2', '1.2.1')).toBe(-1);
        expect(versioningComparisonFn('1.2.3', '2.0.0')).toBe(-1);
        expect(versioningComparisonFn('1.2', '1.3')).toBe(-1);
      });

      it('should return 1 if first version is greater than second', () => {
        expect(versioningComparisonFn('1.2.4', '1.2.3')).toBe(1);
        expect(versioningComparisonFn('2.0.0', '1.2.3')).toBe(1);
        expect(versioningComparisonFn('1.3', '1.2')).toBe(1);
        expect(versioningComparisonFn('1.2.1', '1.2')).toBe(1);
      });

      it('should handle versions with different lengths', () => {
        expect(versioningComparisonFn('1.2', '1.2.0')).toBe(0);
        expect(versioningComparisonFn('1.2.1', '1.2')).toBe(1);
        expect(versioningComparisonFn('1.2', '1.2.1')).toBe(-1);
      });

      it('should handle non-numeric parts as NaN (treated as 0)', () => {
        expect(versioningComparisonFn('1.a.3', '1.0.3')).toBe(0);
        expect(versioningComparisonFn('1.2.b', '1.2.1')).toBe(-1);
      });
    });

    describe('regularComparisonFn', () => {
      it('should compare numbers', () => {
        expect(regularComparisonFn(1, 2)).toBe(-1);
        expect(regularComparisonFn(2, 1)).toBe(1);
        expect(regularComparisonFn(2, 2)).toBe(0);
      });

      it('should compare strings', () => {
        expect(regularComparisonFn('a', 'b')).toBe(-1);
        expect(regularComparisonFn('b', 'a')).toBe(1);
        expect(regularComparisonFn('a', 'a')).toBe(0);
      });

      it('should compare dates', () => {
        const d1 = new Date('2020-01-01');
        const d2 = new Date('2021-01-01');
        expect(regularComparisonFn(d1, d2)).toBe(-1);
        expect(regularComparisonFn(d2, d1)).toBe(1);
        expect(regularComparisonFn(d1, d1)).toBe(0);
      });
    });

    describe('splitterTextArea', () => {
      it('should split text by newlines and trim each line', () => {
        const input = '  foo  \nbar\n baz ';
        expect(splitterTextArea(input)).toEqual(['foo', 'bar', 'baz']);
      });

      it('should remove empty lines', () => {
        const input = '\nfoo\n\nbar\n\n';
        expect(splitterTextArea(input)).toEqual(['foo', 'bar']);
      });

      it('should return empty array for empty input', () => {
        expect(splitterTextArea('')).toEqual([]);
        expect(splitterTextArea('\n\n')).toEqual([]);
      });

      it('should handle lines with only spaces', () => {
        const input = '   \nfoo\n   \nbar\n';
        expect(splitterTextArea(input)).toEqual(['foo', 'bar']);
      });
    });
  });
});
