import { fetchDocuments } from '@workspace/shared-lib/services/documents';
import { defaultConfig } from '../constants/config';

export const getNotifications = async (): Promise<any> => {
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