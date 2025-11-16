import type { DocumentList } from '../../../types/document';

/**
 * @function parseDocuments
 * Get the parsed document list from a stringified list of documents.
 * @param {string} documentsStr - List of documents stringfied.
 * @returns {DocumentList} - The parsed document list.
 */
export const parseDocuments = (documentsStr: string): DocumentList => {
  if (!documentsStr) {
    return [];
  }
  try {
    const parsedDocument = JSON.parse(documentsStr) as DocumentList;
    console.log('parsedDocument', parsedDocument);
    console.log('documentsStr', documentsStr);
    parsedDocument.forEach(doc => {
      if (doc.CreatedAt) {
        doc.CreatedAt = new Date(doc.CreatedAt);
      }
    });
    return parsedDocument;
  } catch (error) {
    console.error('Failed to parse documents prop:', error);
    return [];
  }
}
