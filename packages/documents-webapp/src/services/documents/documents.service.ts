
import type { ServiceConfig } from '@workspace/shared-lib/types/Services';
import { fetchDocuments } from '@workspace/shared-lib/services/documents';

const defaultConfig: ServiceConfig = {
    apiUrl: import.meta.env.VITE_API_URL || 'localhost',
    apiPort: import.meta.env.VITE_API_PORT || '9090',
};

export const getDocuments = async (): Promise<any> => {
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