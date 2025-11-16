/**
 * @function scaffoldMainSection
 * Initializes the main section within the provided container.
 * @param {nodeContainer} HTMLDivElement - The container to scaffold the main section into.
 * @returns {void}
 */
export const scaffoldMainSection = (nodeContainer: HTMLDivElement): void => {
    const saveDocumentHandler = (event: CustomEvent) => {
        const newDoc = event.detail;
        console.log('------New document received in main section:', newDoc);
        // Here you can add logic to save the document to local storage or send it to an API
    }
    const htmlToInsert = `
        <documents-list id="docList"></documents-list>
    `;
    nodeContainer.insertAdjacentHTML('beforeend', htmlToInsert);
    document.getElementById('docList')?.addEventListener('newDocument', saveDocumentHandler);
}
