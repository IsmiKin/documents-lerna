import { ServiceConfig } from '../types/Services';
import { PROTOCOLS, ENTITIES } from '../constants/';
import type { DocumentResourceList } from '../types/Document';

export const fetchDocuments = async (config: ServiceConfig = {
    apiUrl: 'localhost',
    apiPort: '9090',
}): Promise<DocumentResourceList> => {
  const response = await fetch(
    `${PROTOCOLS.HTTP}://${config.apiUrl}:${config.apiPort}/${ENTITIES.DOCUMENT}`,
  );

  const documents: DocumentResourceList = await response.json();
  
  return documents;
};
