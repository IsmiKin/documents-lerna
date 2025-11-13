import { getNotificationsWS } from '@workspace/shared-lib/services/notifications';
import { defaultConfig } from '../constants/config';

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

export const getCurrentNotificationsCardinal = (): number => {
    const notifications = parseInt(localStorage.getItem('notifications') || '0');
    return isNaN(notifications) ? 0 : notifications;
}

export const setCurrentNotificationsCardinal = (cardinal: number) => {
    localStorage.setItem('notifications', cardinal.toString());
}