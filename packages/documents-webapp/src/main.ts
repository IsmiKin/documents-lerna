import './style.css'
import { setupCounter } from './counter.ts'
import { getDocuments } from './services/documents/documents.service.ts';
import { getNotificationsChannel } from './services/notifications/notifications.service.ts';

const mockData = {
    documents: [
        {
            "Attachments": [
                "European Amber Lager",
                "Wood-aged Beer"
            ],
            "Contributors": [
                {
                    "ID": "1b41861e-51e2-4bf4-ba13-b20f01ce81ef",
                    "Name": "Jasen Crona"
                },
                {
                    "ID": "2a1d6ed0-7d2d-4dc6-b3ea-436a38fd409e",
                    "Name": "Candace Jaskolski"
                },
                {
                    "ID": "9ae28565-4a1c-42e3-9ae8-e39e6f783e14",
                    "Name": "Rosemarie Schaden"
                }
            ],
            "CreatedAt": "1912-03-08T06:01:39.382278739Z",
            "ID": "69517c79-a4b2-4f64-9c83-20e5678e4519",
            "Title": "Arrogant Bastard Ale",
            "UpdatedAt": "1952-02-29T22:21:13.817038244Z",
            "Version": "5.3.15"
        },
        {
            "Attachments": [
                "Strong Ale",
                "Stout",
                "Dark Lager",
                "Belgian Strong Ale"
            ],
            "Contributors": [
                {
                    "ID": "1bbb6853-390f-49aa-a002-fb60908f8b0e",
                    "Name": "Hermann Lowe"
                }
            ],
            "CreatedAt": "1993-11-12T00:55:44.438198299Z",
            "ID": "d7e00994-75e6-48f1-b778-e5d31ead7136",
            "Title": "Ten FIDY",
            "UpdatedAt": "1946-04-15T06:09:44.564202073Z",
            "Version": "5.1.15"
        },
        {
            "Attachments": [
                "Bock",
                "English Pale Ale",
                "Wood-aged Beer",
                "Belgian And French Ale"
            ],
            "Contributors": [
                {
                    "ID": "de30f704-1102-40f4-8517-a0361378370c",
                    "Name": "Velda Watsica"
                },
                {
                    "ID": "f65b8ce0-1276-4a07-899c-a41387c9360c",
                    "Name": "Helmer Hauck"
                }
            ],
            "CreatedAt": "2007-12-11T02:35:33.701912202Z",
            "ID": "fe6ad6ed-a5bd-480b-8688-fd3652b2a6d9",
            "Title": "Orval Trappist Ale",
            "UpdatedAt": "1972-01-02T13:12:29.948799707Z",
            "Version": "1.3.1"
        }
    ]
};

const documents = await getDocuments();
console.log('Fetched documents:', documents);

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <header role="toolbar">
        <notification-center></notification-center>
    </header>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
    <section role="main">
      <documents-list id="docList"></documents-list>
    </section>
    <my-component first="Stencil" middle="'Don't call me a framework'" last="JS"></my-component>
    <footer>
    Credits
    </footer>
  </div>
`

// Initial load of documents into the documents-list component
const documentList = document.querySelector<HTMLButtonElement>('#docList');
documentList!.setAttribute('documents', JSON.stringify(documents));

// Initial setup of the notification center
const notificationCenter = document.querySelector<HTMLDivElement>('notification-center');
const ws = getNotificationsChannel();

ws.onmessage = (event: MessageEvent) => {
    console.log('New notification received:', event.data);
    if (notificationCenter) {
        const notificationEvent = new CustomEvent('new-notification', { detail: event.data });
        notificationCenter.dispatchEvent(notificationEvent);
    }
}
ws.onerror = (error) => {
    console.error('WebSocket error:', error);
};
setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
