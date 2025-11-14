import type { SortableTypes } from '@workspace/shared-lib/types/Common';
import type { DocumentItem } from '../types/document';
import { SortBy } from '../constants';

// NOTE: Stencil JS has an issue when using lerna and importing
// another TS projects due to rollup config.
// versioning and regular functions could be exposed in shared-lib/utils/sorting.ts

/** @function versioningComparisonFn
 * Function to compare two sortable types (string, number, Date)
 * @name versioningComparisonFn
 * @param {string} versionElement - The first value to compare.
 * @param {string} anotherVersionElement - The second value to compare.
 * @returns {number}
 */
export const versioningComparisonFn = (versionElement: string, anotherVersionElement: string): number => {
  const versionElementParts = versionElement.split('.').map(num => parseInt(num, 10));
  const anotherVersionElementParts = anotherVersionElement.split('.').map(num => parseInt(num, 10));

  for (let i = 0; i < Math.max(versionElementParts.length, anotherVersionElementParts.length); i++) {
    const versionElementPart = versionElementParts[i] || 0;
    const anotherVersionElementPart = anotherVersionElementParts[i] || 0;

    if (versionElementPart < anotherVersionElementPart) return -1;
    if (versionElementPart > anotherVersionElementPart) return 1;
  }

  return 0;
}

/** @function regularComparisonFn
 * Function to compare two sortable types (string, number, Date)
 * @name regularComparisonFn
 * @param {SortableTypes} firstElement - The first value to compare.
 * @param {SortableTypes} secondElement - The second value to compare.
 * @returns {number}
 */
export const regularComparisonFn = (firstElement: SortableTypes, secondElement: SortableTypes): number => {
  if (firstElement < secondElement) return -1;
  if (firstElement > secondElement) return 1;
  return 0;
}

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
