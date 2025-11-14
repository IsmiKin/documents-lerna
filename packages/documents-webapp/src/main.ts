import './style.css'
import { setupCounter } from './counter.ts'
import { getDocuments } from './services/documents/documents.service.ts';
import { getCurrentNotificationsCardinal, getNotificationsChannel, setCurrentNotificationsCardinal } from './services/notifications/notifications.service.ts';
import { scaffoldLayout } from './layout/basic.ts';
// TODO: Make file / function to initialize data
const documents = await getDocuments();
console.log('Fetched documents:', documents);

// TODO: Make files to initialize layout
scaffoldLayout(document.querySelector<HTMLDivElement>('#app')!);

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="AppContainer">
    <header role="toolbar">
        <notification-center id="notification-center"></notification-center>
    </header>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <section role="main">
      <documents-list id="docList"></documents-list>
    </section>    
    <footer>
    Credits
    </footer>
  </div>
`
// TODO: Make file to setup header (notifications)

// TODO: Make file to setup document list
// Initial load of documents into the documents-list component
const documentList = document.querySelector<HTMLButtonElement>('#docList');
documentList!.setAttribute('documents', JSON.stringify(documents));

// TODO: Make file to setup footer

// Initial setup of the notification center
setCurrentNotificationsCardinal(0);
const notificationCenter = document.querySelector<HTMLDivElement>('#notification-center');
const ws = getNotificationsChannel();

ws.onmessage = (event: MessageEvent) => {
    console.info('New notification received:', event.data);
    const currentNotificationsCardinal = getCurrentNotificationsCardinal();
    const newCardinal = currentNotificationsCardinal + 1;
    setCurrentNotificationsCardinal(newCardinal);    
    notificationCenter!.setAttribute('notificationsCardinal', newCardinal.toString());
}
ws.onerror = (error) => {
    console.error('WebSocket error:', error);
};
setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
