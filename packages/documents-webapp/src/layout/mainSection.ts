import { saveDocument, getDocuments } from '../services/documents/documents.service.ts';
import { setupDocumentList } from '../components/DocumentList/DocumentList.ts';

const saveDocumentHandler = async (event: CustomEvent) => {
    const docListNode = document.getElementById('docList');
    const newDoc = event.detail;        
    const updatedDocuments = await saveDocument(newDoc);
    debugger;

    setupDocumentList(docListNode, updatedDocuments);
}

/**
 * @function scaffoldMainSection
 * Initializes the main section within the provided container.
 * @param {nodeContainer} HTMLDivElement - The container to scaffold the main section into.
 * @returns {void}
 */
export const scaffoldMainSection = (nodeContainer: HTMLDivElement): void => {
    const htmlToInsert = `
        <documents-list id="docList"></documents-list>
    `;
    nodeContainer.insertAdjacentHTML('beforeend', htmlToInsert);
    const docListNode = document.getElementById('docList');

    docListNode?.addEventListener('newDocument', saveDocumentHandler);
}
