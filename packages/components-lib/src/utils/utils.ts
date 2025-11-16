import type { SortableTypes } from '@workspace/shared-lib/types/Common';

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

/** @function splitterTextArea
 * Function to split a textarea input into an array of trimmed non-empty strings
 * @name splitterTextArea
 * @param {string} text - The textarea input text to split.
 * @returns {string[]} - An array of trimmed non-empty strings.
 */
export const splitterTextArea = (text: string): string[] => {
 return text.split('\n').map(c => c.trim()).filter(c => c);
}
