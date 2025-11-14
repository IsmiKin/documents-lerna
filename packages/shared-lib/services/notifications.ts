import { PROTOCOLS, ENTITIES } from '../constants/index';
import type { ServiceConfig } from '../types/Services';

/**
 * @function getNotificationsWS
 * Get the WebSocket connection for notifications.
 * @param {ServiceConfig} config - The service configuration.
 * @returns {WebSocket} - The WebSocket connection.
 */
export const getNotificationsWS = (config: ServiceConfig = {
    apiUrl: 'localhost',
    apiPort: '9090',
}): WebSocket => {
    return new WebSocket(`${PROTOCOLS.WS}://${config.apiUrl}:${config.apiPort}/${ENTITIES.NOTIFICATION}`);
};