import { v4 as uuidv4 } from 'uuid';
/**
 * Generates a document with default values.
 * @param {Partial<DocumentResource>} document - The document to enrich.
 * @returns {DocumentResource} The enriched document.
 */
export const generateDocumentWithDefaults = (document: Partial<DocumentResource>): DocumentResource => {
    return {
        ID: document.ID || generateUniqueId(),
        Title: document.Title || 'Untitled Document',
        Version: document.Version || '0.1.0',
        Contributors: document.Contributors || [],
        Attachments: document.Attachments || [],
        CreatedAt: document.CreatedAt || new Date(),
        UpdatedAt: document.UpdatedAt || new Date(),
    };
}

/**
 * Enrich a document with default values.
 * @param {Partial<DocumentResource>} document - The document to enrich.
 * @returns {DocumentResource} The enriched document.
 */
export const enrichDocumentWithUUids = (document: Partial<DocumentResource>): DocumentResource => {
    return {
        ID: generateUniqueId(),
        Title: document.Title,
        Version: document.Version,
        Contributors: document.Contributors.map(contributor => ({
            ID: generateUniqueId(),
            Name: contributor.Name,
        })),
        Attachments: document.Attachments || [],
        CreatedAt: document.CreatedAt || new Date(),
        UpdatedAt: document.UpdatedAt || new Date(),
    };
}

// Generates a unique identifier - wrapper to be used "as plugin" 
// in case we change the uuid library in the future
export const generateUniqueId = (): string => {
    return uuidv4();
}