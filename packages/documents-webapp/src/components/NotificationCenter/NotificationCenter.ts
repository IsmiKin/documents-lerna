import { getCurrentNotificationsCardinal, getNotificationsChannel, setCurrentNotificationsCardinal } from '../../services/notifications/notifications.service.ts';

/**
 * @function setupNotificationCenter
 * Initializes the notification center within the provided container.
 * @param {nodeContainer} HTMLDivElement - The container to setup the component into.
 * @returns {void}
 */
export const setupNotificationCenter = (nodeContainer: HTMLDivElement): void => {     
    setCurrentNotificationsCardinal(0);    
    const ws = getNotificationsChannel();
    debugger;
    ws.onmessage = (event: MessageEvent) => {
        console.info('New notification received:', event.data);
        const currentNotificationsCardinal = getCurrentNotificationsCardinal();
        const newCardinal = currentNotificationsCardinal + 1;
        setCurrentNotificationsCardinal(newCardinal);    
        nodeContainer!.setAttribute('notificationsCardinal', newCardinal.toString());
    }
    ws.onerror = (error) => {
        console.error('WebSocket error:', error);
    };
}
