import { getNotificationsWS } from '@workspace/shared-lib/services/notifications';
import { defaultConfig } from '../constants/config';

/**
 * @function getNotificationsChannel
 * Establishes a WebSocket connection for notifications.
 * @returns {WebSocket} The WebSocket connection.
 */
export const getNotificationsChannel = (): WebSocket => {
    const ws = getNotificationsWS(defaultConfig);
    ws.onopen = () => {
        console.log('WebSocket connection established for notifications.');
    };
    ws.onclose = () => {
        console.log('WebSocket connection closed for notifications.');
    }

    return ws;
};

/**
 * @function getCurrentNotificationsCardinal
 * @returns {number} The current notifications cardinality.
 */
export const getCurrentNotificationsCardinal = (): number => {
    const notifications = parseInt(localStorage.getItem('notifications') || '0');
    return isNaN(notifications) ? 0 : notifications;
}

/**
 * @function setCurrentNotificationsCardinal
 * @param {number} cardinal - The new notifications cardinality.
 */
export const setCurrentNotificationsCardinal = (cardinal: number) => {
    localStorage.setItem('notifications', cardinal.toString());
}