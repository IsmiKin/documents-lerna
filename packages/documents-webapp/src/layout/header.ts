/**
 * @function scaffoldHeader
 * Initializes the header within the provided container.
 * @param {nodeContainer} HTMLDivElement - The container to scaffold the header into.
 * @returns {void}
 */
export const scaffoldHeader = (nodeContainer: HTMLDivElement): void => {
    const htmlToInsert = `
        <notification-center id="notificationCenter"></notification-center>        
    `;    
    nodeContainer.insertAdjacentHTML('beforeend', htmlToInsert);    
}
