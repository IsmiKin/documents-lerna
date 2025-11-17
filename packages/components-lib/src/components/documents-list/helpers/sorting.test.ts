import { getComparisonFn } from './sorting';
import { SortBy } from '../constants';
import type { DocumentItem } from '../../../types/document';

// Mock comparison functions
jest.mock('../../../utils/utils', () => ({
    versioningComparisonFn: jest.fn((a, b) => a.localeCompare(b)),
    regularComparisonFn: jest.fn((a, b) => a.localeCompare(b)),
}));

describe('getComparisonFn', () => {
    const docA: DocumentItem = {
      Version: '1.0.0',
      CreatedAt: '2024-01-01',
      Title: 'Alpha',
      Attachments: [],
      Contributors: [],
      ID: 'docA',
    } as unknown as DocumentItem;

    const docB: DocumentItem = {
      Version: '2.0.0',
      CreatedAt: '2024-02-01',
      Title: 'Beta',
      Attachments: [],
      Contributors: [],
      ID: 'docB',
    } as unknown as DocumentItem;

    it('returns versioningComparisonFn for SortBy.Version', () => {
        const fn = getComparisonFn(SortBy.Version);
        expect(fn(docA, docB)).toBeLessThan(0); // '1.0.0' < '2.0.0'
    });

    it('returns regularComparisonFn for SortBy.CreatedAt', () => {
        const fn = getComparisonFn(SortBy.CreatedAt);
        expect(fn(docA, docB)).toBeLessThan(0); // '2024-01-01' < '2024-02-01'
    });

    it('returns regularComparisonFn for SortBy.Title', () => {
        const fn = getComparisonFn(SortBy.Title);
        expect(fn(docA, docB)).toBeLessThan(0); // 'Alpha' < 'Beta'
    });

    it('returns regularComparisonFn for unknown SortBy', () => {
        // @ts-expect-error testing default case
        const fn = getComparisonFn('unknown');
        expect(fn(docA, docB)).toBeLessThan(0); // 'Alpha' < 'Beta'
    });
});
