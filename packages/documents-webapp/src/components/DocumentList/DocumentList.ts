import { getCurrentNotificationsCardinal, getNotificationsChannel, setCurrentNotificationsCardinal } from '../../services/notifications/notifications.service.ts';
import type { DocumentResourceList } from '@workspace/shared-lib/types/Document';

/**
 * @function setupDocumentList
 * Initializes the document list within the provided container.
 * @param {nodeContainer} HTMLDivElement - The container to setup the component into.
 * @param {documents} DocumentResourceList - The list of documents to display.  
 * @returns {void}
 */
export const setupDocumentList = (nodeContainer: HTMLDivElement, documents: DocumentResourceList): void => {
    const documentList = document.querySelector<HTMLButtonElement>('#docList');
    documentList!.setAttribute('documents', JSON.stringify(documents));    
}
