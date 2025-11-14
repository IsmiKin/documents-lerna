import { regularComparisonFn, versioningComparisonFn } from '@workspace/shared-lib/utils/sorting';
import type { DocumentItem } from '../types/document';
import { SortBy } from '../constants';

/**
 * @function getComparisonFn
 * Get the comparison function for sorting documents based on the selected criteria.
 * @param {SortBy} sortBy - The criteria to sort by.
 * @returns {function(DocumentItem, DocumentItem): number} - The comparison function.
 */
export const getComparisonFn = (sortBy: SortBy): ((a: DocumentItem, b: DocumentItem) => number) => {
  switch (sortBy) {
    case SortBy.Version:
      return (a, b) => versioningComparisonFn(a.Version, b.Version);
    case SortBy.CreatedAt:
      return (a, b) => regularComparisonFn(a.CreatedAt, b.CreatedAt);
    case SortBy.Title:
    default:
      return (a, b) => regularComparisonFn(a.Title, b.Title);
  }
}
