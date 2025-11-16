
import { fetchDocuments } from '@workspace/shared-lib/services/documents';
import type { DocumentResourceList } from '@workspace/shared-lib/types/Document';
import { enrichDocumentWithUUids } from '@workspace/shared-lib/helpers/documentHelpers';
import { defaultConfig } from '../constants/config';


/**
 * @function getDocuments
 * Fetch documents from the server or local storage.
 * @returns {Promise<DocumentResourceList>} The list of documents.
 */
export const getDocuments = async (): Promise<DocumentResourceList> => {
    let documents = [];
    try {
        documents = await fetchDocuments(defaultConfig);        
    } catch (error) {
        console.error('Error fetching documents:', error);
        throw error;
    } finally {
        if(!documents.length) {
            console.warn('No documents found from the server.');
            console.info('Fetching documents from local storage.');
            documents = localStorage.getItem('documents') 
                ? JSON.parse(localStorage.getItem('documents')!) 
                : [];
        }
        localStorage.setItem('documents', JSON.stringify(documents));
        return documents;
        console.info('Fetch documents attempt finished.');
    }
};

/**
 * @function saveDocument
 * Save a new document to local storage.
 * @param {Partial<DocumentResourceList>} newDocument - The new document to save.
 * @returns {Promise<void>}
 */
export const saveDocument = async (newDocument: Partial<DocumentResource>): Promise<void> => {
    let updatedDocuments: DocumentResourceList = [];
    const newDocumentWithUuid = enrichDocumentWithUUids(newDocument);    
    try {
        const existingDocuments = localStorage.getItem('documents') 
            ? JSON.parse(localStorage.getItem('documents')!) 
            : [];
        updatedDocuments = [newDocumentWithUuid, ...existingDocuments];
        localStorage.setItem('documents', JSON.stringify(updatedDocuments));
        console.info('Document saved successfully.');
    } catch (error) {
        console.error('Error saving document:', error);
        throw error;
    }
    return updatedDocuments;
}