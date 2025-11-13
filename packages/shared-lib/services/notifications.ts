import { ServiceConfig } from '../types/Services';
import { PROTOCOLS, ENTITIES } from '../constants/';

export const getNotificationsWS = (config: ServiceConfig = {
    apiUrl: 'localhost',
    apiPort: '9090',
}): WebSocket => {
    return new WebSocket(`${PROTOCOLS.WS}://${config.apiUrl}:${config.apiPort}/${ENTITIES.NOTIFICATION}`);
};