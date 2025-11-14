import './style.css';
import './layout/basic.css';
import type { DocumentResourceList } from '@workspace/shared-lib/types/Document';
import { setupCounter } from './counter.ts'
import { getDocuments } from './services/documents/documents.service.ts';
import { getCurrentNotificationsCardinal, getNotificationsChannel, setCurrentNotificationsCardinal } from './services/notifications/notifications.service.ts';
import { scaffoldLayout } from './layout/basic.ts';
import { scaffoldHeader } from './layout/header.ts';
import { scaffoldMainSection } from './layout/mainSection.ts';
import { setupNotificationCenter } from './components/NotificationCenter/NotificationCenter.ts';
import { setupDocumentList } from './components/DocumentList/DocumentList.ts';  

const documents: DocumentResourceList = await getDocuments();

scaffoldLayout(document.querySelector<HTMLDivElement>('#app')!);
scaffoldHeader(document.querySelector<HTMLDivElement>('#header')!);
scaffoldMainSection(document.querySelector<HTMLDivElement>('#main')!);

setupNotificationCenter(document.querySelector<HTMLDivElement>('#notificationCenter')!);
setupDocumentList(document.querySelector<HTMLDivElement>('#docList')!, documents);

// TODO: Make file to setup footer