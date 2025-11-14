/**
 * @function scaffoldLayout
 * Initializes the basic layout structure of the application.
 * @param {nodeContainer} HTMLDivElement - The container to scaffold the layout into.
 * @returns {void}
 */
export const scaffoldLayout = (nodeContainer: HTMLDivElement): void => {
 nodeContainer.innerHTML = `
   <div class="AppContainer">
     <header id="header" role="toolbar"></header>
     <section id="main" role="main"></section>
     <footer></footer>
   </div>
 `
}
