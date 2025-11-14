import { PROTOCOLS, ENTITIES } from '../constants/';
import type { ServiceConfig } from '../types/Services';
import type { DocumentResourceList } from '../types/Document';

/**
 * @function fetchDocuments
 * Fetch the list of documents from the API.
 * @param {ServiceConfig} config - The service configuration.
 * @returns {Promise<DocumentResourceList>} - The list of documents.
 */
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
