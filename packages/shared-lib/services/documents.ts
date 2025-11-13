import { ServiceConfig } from '../types/Services';
import type { DocumentResourceList } from '../types/Document';

export const fetchDocuments = async (config: ServiceConfig = {
    apiUrl: 'localhost',
    apiPort: '9090',
}): Promise<DocumentResourceList> => {
  const response = await fetch(
    `http://${config.apiUrl}:${config.apiPort}/documents`,
  );

  const documents: DocumentResourceList = await response.json();
  
  return documents;
};