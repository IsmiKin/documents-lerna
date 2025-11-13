
import type { ServiceConfig } from '../types/services';

const defaultConfig: ServiceConfig = {
    apiUrl: 'localhost',
    apiPort: '9090',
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
            console.warn('No documents found.');
            documents = localStorage.getItem('documents') 
                ? JSON.parse(localStorage.getItem('documents')!) 
                : [];
        }
        localStorage.setItem('documents', JSON.stringify(documents));
        return documents;
        console.info('Fetch documents attempt finished.');
    }
};

export const initializeServiceConfig = (): void => {
    // Placeholder for any future configuration initialization
    console.info('Documents service configuration initialized.');
}

export const fetchDocuments = async (config: ServiceConfig): Promise<any> => {
  const response = await fetch(
    `http://${config.apiUrl}:${config.apiPort}/documents`,
  );

  const data : any = await response.json();

  return data;
};