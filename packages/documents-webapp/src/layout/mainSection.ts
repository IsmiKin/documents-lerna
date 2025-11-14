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
}
